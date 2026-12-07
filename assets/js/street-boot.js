import {unpackPacket} from './street-packet.js';

export async function streetResponse(url) {
  const early=globalThis.streetRequests?.get(url.href);
  globalThis.streetRequests?.delete(url.href);
  const response=await early || await fetch(url);
  if(!response.ok)throw Error('Scene asset failed to load ('+response.status+')');
  return response;
}

async function download(url){return unpackPacket((await streetResponse(url)).body);}

export const sceneBuffer = download;

// Allow glTF to decode the opening textures while the mesh data is still in flight.
export function packedGeometry(parser,geometry) {
  return {
    name:'PortfolioPackedGeometry',
    beforeRoot() {
      // These portrait shapes have zero weight in every opening performance.
      for (const i of parser.json.extras?.deferredExpressions?.views || []) {
        const buffer = new ArrayBuffer(parser.json.bufferViews[i].byteLength);
        parser.cache.add('bufferView:' + i,Promise.resolve(buffer));
      }
      parser.json.buffers.forEach((buffer,index) => {
        if (!buffer.uri?.endsWith('-geometry.bin.gz')) return;
        const url = new URL(buffer.uri,parser.options.path);
        parser.cache.add('buffer:' + index,geometry ? Promise.resolve(geometry) : sceneBuffer(url));
      });
    },
  };
}

// ANGLE specializes the skinned vertex shader at its first draw for each
// attribute format. Queue these tiny draws before the actor geometry arrives.
async function preparePortraitInputs(gl,layouts,ready,key) {
  if(!layouts?.length)return;
  const ext=gl.getExtension('KHR_parallel_shader_compile');
  const programs=new Set(layouts.map(([v,f,a])=>ready.get(key(v,f,a)).program));
  while(!gl.isContextLost() && [...programs].some(p=>!gl.getProgramParameter(p,ext.COMPLETION_STATUS_KHR))){
    await new Promise(resolve=>setTimeout(resolve,8));
  }
  if(gl.isContextLost())return;
  const oldVAO=gl.getParameter(gl.VERTEX_ARRAY_BINDING), oldBuffer=gl.getParameter(gl.ARRAY_BUFFER_BINDING);
  const oldFBO=gl.getParameter(gl.FRAMEBUFFER_BINDING), oldProgram=gl.getParameter(gl.CURRENT_PROGRAM);
  const oldRB=gl.getParameter(gl.RENDERBUFFER_BINDING);
  const vao=gl.createVertexArray(), vertex=gl.createBuffer(),index=gl.createBuffer();
  const fbo=gl.createFramebuffer(),color=gl.createRenderbuffer();
  gl.bindRenderbuffer(gl.RENDERBUFFER,color);gl.renderbufferStorage(gl.RENDERBUFFER,gl.RGBA16F,1,1);
  gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,color);
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER,vertex);gl.bufferData(gl.ARRAY_BUFFER,256,gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,index);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2]),gl.STATIC_DRAW);
  for(const [v,f,a,inputs] of layouts){
    const {program}=ready.get(key(v,f,a));
    gl.useProgram(program);
    const enabled=[];
    for(const [,size,type,normalized,integer,location] of inputs){
      if(location<0)continue;
      enabled.push(location);gl.enableVertexAttribArray(location);
      if(integer)gl.vertexAttribIPointer(location,size,type,0,0);
      else gl.vertexAttribPointer(location,size,type,normalized,0,0);
    }
    gl.drawElements(gl.TRIANGLES,3,gl.UNSIGNED_SHORT,0);
    for(const location of enabled)gl.disableVertexAttribArray(location);
  }
  gl.flush();
  gl.useProgram(oldProgram);gl.bindVertexArray(oldVAO);gl.bindBuffer(gl.ARRAY_BUFFER,oldBuffer);
  gl.bindFramebuffer(gl.FRAMEBUFFER,oldFBO);gl.bindRenderbuffer(gl.RENDERBUFFER,oldRB);
  gl.deleteVertexArray(vao);gl.deleteBuffer(vertex);gl.deleteBuffer(index);
  gl.deleteFramebuffer(fbo);gl.deleteRenderbuffer(color);
  // A driver can specialize vertex formats after linking. Let the main thread
  // keep decoding assets until those draws finish before querying uniforms.
  const fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
  if(fence){
    gl.flush();
    while(!gl.isContextLost() && gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED){
      await new Promise(resolve=>setTimeout(resolve,6));
    }
    gl.deleteSync(fence);
  }
}

// Independent of mesh parsing: only an exact GLSL pair and attribute binding can be reused.
async function preparePrograms(gl) {
  if (!gl.getExtension('KHR_parallel_shader_compile')) return;
  const {default:{lines,shaders,programs,inputLayouts}}=await import('./street-programs.js?v=2');
  const sources = shaders.map(([,indices])=>indices.map(i=>lines[i]).join('\n'));
  const stages = shaders.map(([type],i)=>{
    const shader = gl.createShader(type);
    gl.shaderSource(shader,sources[i]);
    gl.compileShader(shader);
    return shader;
  });
  const ids = new Map(sources.map((str,i)=>[str,i])), ready = new Map();
  const key = (v,f,attribute) => v+'/'+f+'/'+attribute;
  for (const [v,f,attribute] of programs) {
    const program = gl.createProgram(), vertex=stages[v], fragment=stages[f];
    gl.attachShader(program,vertex);
    gl.attachShader(program,fragment);
    const inputs=inputLayouts?.find(p=>p[0]===v && p[1]===f && p[2]===attribute)?.[3];
    if(inputs)for(const [name,,,,,location] of inputs)gl.bindAttribLocation(program,location,name);
    if (attribute) gl.bindAttribLocation(program,0,attribute);
    gl.linkProgram(program);
    ready.set(key(v,f,attribute),{program,vertex,fragment});
  }
  gl.flush();
  await preparePortraitInputs(gl,inputLayouts,ready,key);
  // Three names an otherwise identical shader after the first material using it.
  // The first visible street material can differ between camera aspect ratios.
  const canonical=source=>source.replace(/^#define SHADER_NAME .*$/m,'#define SHADER_NAME');
  const canonicalIds=new Map(), stageIds=sources.map(source=>{
    const normalized=canonical(source);
    if(!canonicalIds.has(normalized))canonicalIds.set(normalized,canonicalIds.size);
    return canonicalIds.get(normalized);
  });
  const aliases=new Map(programs.map(([v,f,a])=>[key(stageIds[v],stageIds[f],a),key(v,f,a)]));
  const resolveId=source=>{const index=ids.get(source);return index===undefined ? canonicalIds.get(canonical(source)) : stageIds[index];};
  const take = (vert,frag,attribute)=>{
    let id=key(ids.get(vert),ids.get(frag),attribute);
    if(!ready.has(id))id=aliases.get(key(resolveId(vert),resolveId(frag),attribute));
    const cached=ready.get(id);
    ready.delete(id);
    return cached;
  };
  const dispose = ()=>{
    for (const {program} of ready.values()) gl.deleteProgram(program);
    for (const shader of stages) gl.deleteShader(shader);
    ready.clear();
    ids.clear();aliases.clear();
    stages.length = 0;
  };
  return {take,dispose};
}

const imageFiles=['shanghai-opening.webp','Maps/crossing-light-opening.webp','textures/billboard-parallel-phantasia.webp',
  'textures/billboard-angela-pang-growth.webp','Maps/rain-roofs.webp','Maps/moon-shadow.webp','Maps/junction-shadow.webp'];

function openingImages(bytes){
  const base=new URL('../models/hong-kong-street/',import.meta.url);
  const packet=(bytes || streetResponse(new URL('Maps/opening-images-v2.bin',base)).then(r=>r.arrayBuffer())).then(buffer=>{
    const view=new DataView(buffer);
    let offset=imageFiles.length*4;
    const files=new Map(imageFiles.map((name,index)=>{
      const length=view.getUint32(index*4,true),url=new URL(name,base).href;
      const blob=new Blob([new Uint8Array(buffer,offset,length)],{type:'image/webp'});
      offset+=length;return [url,blob];
    }));
    if(offset!==buffer.byteLength)throw Error('Invalid opening image packet');
    return files;
  }).catch(()=>new Map());
  async function decode(url,flip=false){
    const files=await packet;
    const blob=files.get(url.href) || await (await streetResponse(url)).blob();
    return createImageBitmap(blob,{imageOrientation:flip?'flipY':'none',premultiplyAlpha:'none',colorSpaceConversion:'none'});
  }
  return {decode,depths:Promise.all(imageFiles.slice(4).map(name=>decode(new URL(name,base)))).catch(()=>null)};
}

export let streetBoot;

export function openStreetCanvas(canvas,{layout,surfaces,portrait,images:bytes}={},context=null) {
  const images=openingImages(bytes);
  if(!context)canvas.width=canvas.height=1;
  const gl = context || canvas.getContext('webgl2',{alpha:true,depth:true,stencil:true,antialias:false});
  if (!gl) return;
  // First enabling filtering can synchronize the GPU process. Do it before
  // any shader work is queued so material setup can use the cached capability.
  const filtering=gl.getExtension('EXT_texture_filter_anisotropic') ||
    gl.getExtension('MOZ_EXT_texture_filter_anisotropic') || gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
  const maxAnisotropy=filtering ? gl.getParameter(filtering.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 1;
  for(const name of ['WEBGL_clip_cull_distance','OES_texture_float_linear','EXT_color_buffer_half_float','WEBGL_multisampled_render_to_texture'])gl.getExtension(name);
  const programs=gl.getExtension('EXT_color_buffer_float') ? preparePrograms(gl).catch(()=>null) : null;
  return streetBoot={canvas,gl,layout,surfaces,portrait,programs,images,depths:images.depths,maxAnisotropy};
}
if(typeof document!=='undefined' && document.querySelector('script[data-street-boot]') &&
    !globalThis.streetThread && new URL(location.href).searchParams.get('scene')!=='light' && 'DecompressionStream' in globalThis){
  openStreetCanvas(document.createElement('canvas'),globalThis.streetPreparation);
  delete globalThis.streetPreparation;
}
