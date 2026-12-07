import {unpackPacket} from './street-packet.js';
import {MeshoptDecoder} from '../vendor/meshoptimizer/meshopt_decoder.module.js';

let resolveGeometry;
const geometry=new Promise(resolve=>{resolveGeometry=resolve;});
export async function prepareAsset({data}){
  if(data.geometry){resolveGeometry(unpackPacket(data.geometry));return;}
  const glb=await unpackPacket(data.glb), jsonSize=new DataView(glb).getUint32(12,true);
  const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(glb,20,jsonSize)));
  const imagesReady=Promise.all(doc.images.map(async image=>{
    if(typeof createImageBitmap!=='function')return null;
    const view=doc.bufferViews[image.bufferView];
    const bytes=new Uint8Array(glb,28+jsonSize+(view.byteOffset || 0),view.byteLength);
    try{return await createImageBitmap(new Blob([bytes],{type:image.mimeType}),{premultiplyAlpha:'none',colorSpaceConversion:'none'});}
    catch{return null;}
  }));
  const views=[];
  if(data.hasGeometry){
    const bytes=await geometry;
    await MeshoptDecoder.ready;
    const source=doc.buffers.findIndex(b=>b.uri?.endsWith('-geometry.bin.gz'));
    for(const [i,view] of doc.bufferViews.entries()){
      const e=view.extensions?.EXT_meshopt_compression;
      if(e?.buffer!==source)continue;
      const decoded=new Uint8Array(e.count*e.byteStride);
      MeshoptDecoder.decodeGltfBuffer(decoded,e.count,e.byteStride,new Uint8Array(bytes,e.byteOffset || 0,e.byteLength),e.mode,e.filter);
      views.push([i,decoded.buffer]);
    }
    const images=await imagesReady;
    return [{glb,images,views,geometry:bytes},[glb,bytes,...images.filter(Boolean),...views.map(v=>v[1])]];
  }else{
    const images=await imagesReady;
    return [{glb,images,views},[glb,...images.filter(Boolean)]];
  }
}
