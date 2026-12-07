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
  const geometry=layout.geometry.map(data=>{
    const shape=new T.BufferGeometry();
    shape.setIndex(attribute(data.i));
    for(const [key,value] of Object.entries(data.a))shape.setAttribute(key,attribute(value));
    shape.boundingSphere=sphere(data.s);
    return shape;
  });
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
  }
  scene.updateMatrixWorld(true);
  return {scene,parser,lights:layout.lights,flares:layout.flares};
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
