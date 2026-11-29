// Some hosts apply HTTP gzip decoding before the response reaches JavaScript.
async function download(url, priority) {
  const response = await fetch(url,{priority});
  if (!response.ok) throw new Error(`Scene asset failed to load (${response.status})`);
  const data = await response.arrayBuffer();
  const signature = new Uint8Array(data,0,2);
  if (signature[0] !== 0x1f || signature[1] !== 0x8b) return data;
  return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}

const pending = new Map();
function primeBuffer(url, priority) {
  const request = download(url,priority);
  request.catch(()=>{}); // The consumer handles errors when its loader is ready.
  pending.set(url.href,request);
}
export function sceneBuffer(url) {
  const request = pending.get(url.href);
  pending.delete(url.href);
  return request || download(url);
}

// Allow glTF to decode the opening textures while the mesh data is still in flight.
export function packedGeometry(parser) {
  return {
    name:'PortfolioPackedGeometry',
    beforeRoot() {
      parser.json.buffers.forEach((buffer,index) => {
        if (!buffer.uri?.endsWith('-geometry.bin.gz')) return;
        const url = new URL(buffer.uri,parser.options.path);
        parser.cache.add('buffer:' + index,sceneBuffer(url));
      });
    },
  };
}

// Independent of mesh parsing: only an exact GLSL pair and attribute binding can be reused.
async function preparePrograms(gl) {
  if (!gl.getExtension('KHR_parallel_shader_compile')) return;
  const bytes = await sceneBuffer(new URL('./street-shaders.bin',import.meta.url));
  const {lines, shaders, programs} = JSON.parse(new TextDecoder().decode(bytes));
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
    if (attribute) gl.bindAttribLocation(program,0,attribute);
    gl.linkProgram(program);
    ready.set(key(v,f,attribute),{program,vertex,fragment});
  }
  gl.flush();
  const take = (vert,frag,attribute)=>{
    const id=key(ids.get(vert),ids.get(frag),attribute), cached=ready.get(id);
    ready.delete(id);
    return cached;
  };
  const dispose = ()=>{
    for (const {program} of ready.values()) gl.deleteProgram(program);
    for (const shader of stages) gl.deleteShader(shader);
    ready.clear();
    ids.clear();
    stages.length = 0;
  };
  return {take,dispose};
}

function start() {
  if (!document.querySelector('script[data-street-boot]') ||
      new URL(location.href).searchParams.get('scene') === 'light' ||
      !('DecompressionStream' in window)) return;
  for (const path of ['../models/portrait-start.glb.gz','../models/hong-kong-street/Maps/street-start.glb.gz']) {
    primeBuffer(new URL(path,import.meta.url),'high');
  }
  for (const path of ['../models/portrait-geometry.bin.gz','../models/hong-kong-street/Maps/street-geometry.bin.gz']) {
    primeBuffer(new URL(path,import.meta.url),'auto');
  }
  const canvas = document.createElement('canvas');
  const width = window.innerWidth, height = window.innerHeight;
  const ratio = Math.min(devicePixelRatio,1.5,Math.sqrt(1450000 / (width * height)));
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  const gl = canvas.getContext('webgl2',{alpha:true,depth:true,stencil:true,antialias:false});
  if (!gl) return;
  if (!gl.getExtension('EXT_color_buffer_float')) return {canvas,gl};
  primeBuffer(new URL('../models/hong-kong-street/Maps/crossing-radiance.gz',import.meta.url));
  return {canvas,gl,programs:preparePrograms(gl).catch(()=>null)};
}
export const streetBoot = start();
