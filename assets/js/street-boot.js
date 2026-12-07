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
  if(globalThis.streetEarlyGPU?.gl===gl){
    const {programs,maxAnisotropy}=globalThis.streetEarlyGPU;
    delete globalThis.streetEarlyGPU;
    return streetBoot={canvas,gl,layout,surfaces,portrait,programs,images,depths:images.depths,maxAnisotropy};
  }
  // When the early GPU entry is unavailable Three compiles the actual scene.
  const filtering=gl.getExtension('EXT_texture_filter_anisotropic') ||
    gl.getExtension('MOZ_EXT_texture_filter_anisotropic') || gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
  const maxAnisotropy=filtering ? gl.getParameter(filtering.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 1;
  return streetBoot={canvas,gl,layout,surfaces,portrait,programs:null,images,depths:images.depths,maxAnisotropy};
}
if(typeof document!=='undefined' && document.querySelector('script[data-street-boot]') &&
    !globalThis.streetThread && new URL(location.href).searchParams.get('scene')!=='light' && 'DecompressionStream' in globalThis){
  await globalThis.streetGPUReady;
  const early=globalThis.streetEarlyGPU;
  openStreetCanvas(early?.canvas || document.createElement('canvas'),globalThis.streetPreparation,early?.gl);
  delete globalThis.streetPreparation;
}
