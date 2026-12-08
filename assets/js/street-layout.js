import * as T from '../vendor/three/three.module.min.js';

export async function streetFromLayout(layout, surfaces, boards, lens) {
  const {parser}=surfaces;
  const materials=await parser.getDependencies('material');
  const boardMaterials=boards.map(result=>{
    if(result.status !== 'fulfilled')return null;
    const map=result.value;
    map.colorSpace=T.SRGBColorSpace;
    return new T.MeshStandardMaterial({map,emissive:0xfff4e8,emissiveMap:map,emissiveIntensity:1.05,roughness:.58});
  });
  function attribute(value){return new T.BufferAttribute(value.array,value.size,value.normalized);}
  function sphere([x,y,z,radius]){return new T.Sphere(new T.Vector3(x,y,z),radius);}
  const geometryFor=data=>{
    const shape=new T.BufferGeometry();
    shape.setIndex(attribute(data.i));
    for(const [key,value] of Object.entries(data.a))shape.setAttribute(key,attribute(value));
    shape.boundingSphere=sphere(data.s);
    return shape;
  };
  const geometry=layout.geometry.map(geometryFor),bindings=layout.continuation ? geometry.map(()=>[]) : null;
  const scene=new T.Group();
  for(const node of layout.nodes){
    const shape=geometry[node.g];
    const material=node.m>=0 ? materials[node.m] : node.m===-1 ? lens : boardMaterials[-2-node.m];
    if(!material)continue;
    let mesh;
    if(node.instances){
      mesh=new T.InstancedMesh(shape,material,node.instances.array.length/16);
      mesh.instanceMatrix.array=node.instances.array;
      mesh.boundingSphere=sphere(node.s);
    }else mesh=new T.Mesh(shape,material);
    if(node.matrix)mesh.matrix.fromArray(node.matrix);
    mesh.matrixAutoUpdate=false;
    scene.add(mesh);
    bindings?.[node.g].push(mesh);
  }
  scene.updateMatrixWorld(true);
  async function installGeometry(full,paceUploads){
    if(full.geometry.length!==geometry.length)throw Error('Unexpected complete street geometry count');
    // The entry triangles retain their original order. An equal index count means the
    // entire batch is already resident, including its attributes and instance bindings.
    let pendingBytes=0;
    for(const [id,data] of full.geometry.entries()){
      const previous=geometry[id];
      if(previous.index.count===data.i.array.length)continue;
      const complete=geometryFor(data);
      for(const mesh of bindings[id])mesh.geometry=complete;
      previous.dispose();
      pendingBytes+=data.i.array.byteLength;
      for(const attr of Object.values(data.a))pendingBytes+=attr.array.byteLength;
      if(paceUploads && pendingBytes>=640*1024){
        await new Promise(resolve=>requestAnimationFrame(resolve));
        pendingBytes=0;
      }
    }
    geometry.length=bindings.length=0;
  }
  return {scene,parser,lights:layout.lights,flares:layout.flares,
    continuation:layout.continuation,entryPacket:layout.entryPacket,installGeometry};
}

export async function finishStreet(entry,url){
  const response=await fetch(url,{priority:'high'});
  if(!response.ok)throw Error('Street geometry request failed ('+response.status+')');
  const packet=await response.arrayBuffer(),data=entry ? {entry,tail:packet} : packet;
  let worker;
  if(entry && typeof Worker!=='undefined'){
    try { worker=new Worker(new URL('street-worker.js?v=stream-2',import.meta.url),{name:'layout'}); }
    catch { /* Nested workers are unavailable on some mobile browsers. */ }
  }
  if(!worker){
    const {prepareLayout}=await import('./street-layout-worker.js');
    return (await prepareLayout({data}))[0];
  }
  try{
    return await new Promise((resolve,reject)=>{
      worker.onerror=reject;
      worker.onmessage=e=>e.data.error ? reject(Error(e.data.error)) : resolve(e.data);
      worker.postMessage(data,entry ? [entry,packet] : [packet]);
    });
  }finally{worker.terminate();}
}

export function preparedAsset(parser,data) {
  return {
    name:'PortfolioPreparedAsset',
    beforeRoot(){
      data.images.forEach((image,index)=>{
        if(!image)return;
        const texture=new T.Texture(image);
        texture.userData.mimeType=parser.json.images[index].mimeType;
        texture.needsUpdate=true;
        parser.sourceCache[index]=Promise.resolve(texture);
      });
      for(const [index,buffer] of data.views)parser.cache.add('bufferView:'+index,Promise.resolve(buffer));
      if(parser.json.extras?.hairDetail){
        const opening=parser.json.animations.flatMap((clip,i)=>clip.name.startsWith('Portrait ') ? [parser.getDependency('animation',i)] : []);
        parser.cache.add('animation',Promise.all(opening));
      }
    },
  };
}
