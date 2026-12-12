// Geometry is authored in metres, +Y up, +Z forward. Build the same skin for
// the web and the editable Blender master. Keep unused shapes in the master.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
import {MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer';
import {tailor} from './portrait-tailoring.mjs';
import {makeRig} from './portrait-rig.mjs';
import {haircut} from './portrait-hair.mjs';
import {shadeNose} from './portrait-nose.mjs';
import {addEyes} from './portrait-eyes.mjs';
import {BufferGeometry,Float32BufferAttribute,Vector3} from '../assets/vendor/three/three.module.min.js';

const directory=new URL('../assets/models/',import.meta.url);
function glb(file){
  const end=20+file.readUInt32LE(12);
  return {doc:JSON.parse(file.toString('utf8',20,end)),bin:file.subarray(end+8)};
}
const readFile=name=>readFileSync(new URL(name,directory));
const {doc:source,bin}=glb(readFile('portrait-operator.glb'));
const preview=glb(gunzipSync(readFile('portrait-v9-start.glb.gz')));
const master=process.argv.includes('--master');
const doc=structuredClone(source);
const {nodes}=doc;
const types={5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array};
const sizes={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};
await Promise.all([MeshoptDecoder.ready,MeshoptEncoder.ready]);
function viewBytes(id){
  const view=source.bufferViews[id];
  const ext=view.extensions?.EXT_meshopt_compression;
  if(!ext)return bin.subarray(view.byteOffset||0,(view.byteOffset||0)+view.byteLength);
  const bytes=new Uint8Array(view.byteLength);
  MeshoptDecoder.decodeGltfBuffer(bytes,ext.count,ext.byteStride,bin.subarray(ext.byteOffset||0,(ext.byteOffset||0)+ext.byteLength),ext.mode,ext.filter);
  return bytes;
}
function read(id){
  const a=source.accessors[id],width=sizes[a.type],count=a.count*width;
  function unpack(part,type,length){
    const bytes=viewBytes(part.bufferView);
    return new types[type](bytes.buffer,bytes.byteOffset+(part.byteOffset||0),length);
  }
  const array=a.bufferView===undefined?new types[a.componentType](count):unpack(a,a.componentType,count);
  // glTF uses sparse displacement arrays for blinks, eye movement and brows.
  if(a.sparse){
    const {indices,values,count}=a.sparse;
    const ids=unpack(indices,indices.componentType,count);
    const data=unpack(values,a.componentType,count*width);
    for(let i=0;i<count;i++)array.set(data.subarray(i*width,(i+1)*width),ids[i]*width);
  }
  return array;
}
const accessors=[],views=[],chunks=[];
let offset=0,decoded=0;
function store(bytes){
  const start=offset,pad=(-bytes.length)&3;
  chunks.push(bytes,Buffer.alloc(pad));offset+=bytes.length+pad;
  return start;
}
function write(array,type,componentType,normalized=false,byteStride,index=false,filter){
  const bytes=Buffer.from(array.buffer,array.byteOffset,array.byteLength);
  const stride=byteStride||array.BYTES_PER_ELEMENT*sizes[type],count=bytes.length/stride;
  if(!Number.isInteger(count)||array.some(n=>!Number.isFinite(n)))throw Error('Invalid '+type+' array');
  const view={byteLength:bytes.length,byteStride};
  const a={type,componentType,bufferView:views.length,count,normalized};
  if((type==='VEC3'&&!filter)||type==='SCALAR'){
    a.min=Array(sizes[type]).fill(Infinity);a.max=a.min.map(()=>-Infinity);
    for(let i=0;i<array.length;i++){
      const k=i%(stride/array.BYTES_PER_ELEMENT);
      if(k>=sizes[type])continue;
      a.min[k]=Math.min(a.min[k],array[i]);a.max[k]=Math.max(a.max[k],array[i]);
    }
  }
  if(!master&&(index||stride%4===0)){
    const mode=index?'TRIANGLES':'ATTRIBUTES';
    // Octahedral encoding uses two coordinates for each unit normal.
    // Decode back to the same signed, normalized XYZ vertex format.
    const stream=filter==='OCTAHEDRAL'?
      MeshoptEncoder.encodeFilterOct(Float32Array.from(array,v=>v/32767),count,stride,11):bytes;
    const packed=MeshoptEncoder.encodeGltfBuffer(stream,count,stride,mode);
    view.buffer=1;view.byteOffset=decoded;decoded+=(bytes.length+3)&~3;
    view.extensions={EXT_meshopt_compression:{buffer:0,byteOffset:store(packed),byteLength:packed.length,
      byteStride:stride,count,mode,filter}};
  }else{
    view.buffer=0;view.byteOffset=store(bytes);
  }
  views.push(view);
  return accessors.push(a)-1;
}
function addImage(bytes){
  return views.push({buffer:0,byteOffset:store(bytes),byteLength:bytes.length})-1;
}
const [pack]=preview.doc.extras.surfacePacks;
const full=[0,1,2,4];
for(const [i,image] of doc.images.entries()){
  // The old side finish was replaced by the new swept temple geometry.
  // Keep source texture IDs stable without transferring the unused image.
  if(i===8){image.bufferView=doc.images[6].bufferView;continue;}
  const {doc:src,bin:data}=master||full.includes(i)?{doc:source,bin}:preview;
  const v=src.bufferViews[src.images[i].bufferView];
  image.bufferView=addImage(data.subarray(v.byteOffset||0,(v.byteOffset||0)+v.byteLength));
}
// The preview and scan order denim colour and normal textures differently.
pack.textures=pack.textures.flatMap(([t,start,length])=>{
  const image=preview.doc.textures[t].extensions.EXT_texture_webp.source;
  const index=doc.textures.findIndex(texture=>texture.extensions.EXT_texture_webp.source===image);
  return full.includes(image)||index===8?[]:[[index,start,length]];
});
doc.extras=master?{}:{surfacePacks:[pack]};

const rig=makeRig(doc,read);
const [skin]=doc.skins;
const meshes=[],materials=[],children=[];
function surface(id){
  const material=doc.materials[id];
  if(!materials.includes(material))materials.push(material);
  return materials.indexOf(material);
}
function append(id,name,primitives){
  const node=id??nodes.length;
  const mesh=meshes.push({name,primitives})-1;
  nodes[node]={name,mesh,skin:0};children.push(node);
  return meshes[mesh];
}
function raw(p){
  const a=p.attributes;
  return {p:read(a.POSITION),n:read(a.NORMAL),uv:a.TEXCOORD_0===undefined?null:read(a.TEXCOORD_0),
    j:read(a.JOINTS_0),w:read(a.WEIGHTS_0),index:read(p.indices),material:p.material};
}
function primitive({p,n,uv,j,w,index,material,colors}){
  const count=p.length/3;
  if(!n){
    const g=new BufferGeometry();
    g.setAttribute('position',new Float32BufferAttribute(p,3));g.setIndex(Array.from(index));g.computeVertexNormals();
    n=g.attributes.normal.array;
  }
  const weights=new Uint8Array(count*4),normals=new Int16Array(count*4);
  const axis=new Vector3();
  for(let i=0;i<count;i++){
    const k=4*i;
    let total=0,largest=0;
    for(let c=0;c<4;c++){
      const a=k+c;
      if(w[a]>w[k+largest])largest=c;
      weights[a]=Math.round(255*w[a]);total+=weights[a];
    }
    if(Math.abs(total-255)>3)throw Error('Skin weights '+total+' on '+material);
    weights[k+largest]+=255-total;
    axis.fromArray(n,i*3).normalize();
    if(axis.lengthSq()<.5)axis.set(0,0,1);
    normals[k]=Math.round(axis.x*32767);normals[k+1]=Math.round(axis.y*32767);normals[k+2]=Math.round(axis.z*32767);
  }
  const attributes={
    POSITION:write(Float32Array.from(p,x=>Math.round(x*32768)/32768),'VEC3',5126),
    NORMAL:write(normals,'VEC3',5122,true,8,false,'OCTAHEDRAL'),
    JOINTS_0:write(Uint8Array.from(j),'VEC4',5121),
    WEIGHTS_0:write(weights,'VEC4',5121,true)
  };
  if(uv){
    attributes.TEXCOORD_0=uv.every(n=>n>=0&&n<=1)?
      write(Uint16Array.from(uv,n=>Math.round(65535*n)),'VEC2',5123,true):
      write(Float32Array.from(uv,n=>Math.round(8192*n)/8192),'VEC2',5126);
  }
  if(colors)attributes.COLOR_0=write(Uint8Array.from(colors),'VEC4',5121,true);
  if(count>65535||index.some(i=>i>=count))throw Error('Invalid mesh '+material);
  return {attributes,indices:write(Uint16Array.from(index),'SCALAR',5123,false,undefined,true),material:surface(material)};
}
const face=source.meshes[0];
const body=face.primitives.map(raw);
rig.reshape(body[3],'arms');
rig.reshape(body[4],'neck');
addEyes(rig,body[1]);
body[1].colors=shadeNose(body[1]);
const ibm=write(rig.inverseBind,'MAT4',5126);
const originals=body.map(primitive);
// Bound displacement error in metres at each expression's peak weight.
// Unperformed expressions stay in the editable master only.
const peaks=face.extras.targetNames.map(name=>name.startsWith('mouthSmile')?.36:name.startsWith('cheekSquint')?.16:0);
for(const clip of source.animations){
  for(const c of clip.channels)if(c.target.path==='weights'){
    read(clip.samplers[c.sampler].output).forEach((v,k)=>{
      const id=k%peaks.length;
      peaks[id]=Math.max(peaks[id],Math.abs(v));
    });
  }
}
const character=append(52,'Timothy | Portrait',originals);
character.extras=face.extras;character.weights=face.weights;
for(const [i,p] of face.primitives.entries()){
  const count=body[i].p.length/3;
  const empty=accessors.push({type:'VEC3',componentType:5126,count,min:[0,0,0],max:[0,0,0]})-1;
  originals[i].targets=p.targets.map((t,k)=>{
    const a=source.accessors[t.POSITION];
    if(a.bufferView===undefined&&!a.sparse)return {POSITION:empty};
    if(!master&&!peaks[k])return {POSITION:empty};
    const delta=read(t.POSITION);
    if(master)return {POSITION:write(delta,'VEC3',5126)};
    const packed=new Int16Array(count*4);
    const step=Math.max(1,Math.floor(1.33/peaks[k]));
    for(let v=0;v<delta.length;v++){
      packed[v+Math.floor(v/3)]=Math.round(delta[v]*32767/step)*step;
    }
    return packed.some(Boolean)?{POSITION:write(packed,'VEC3',5122,true,8)}:{POSITION:empty};
  });
}
for(const i of [1,2,3,13]){
  const m=source.meshes[i];
  append(52+i,source.nodes[i+52].name,m.primitives.map(p=>primitive(raw(p))));
}
const outfit=append(64,source.nodes[64].name,[{material:surface(20)}]);
tailor(outfit,skin,write,rig,source,read);
skin.inverseBindMatrices=ibm;
for(const {name,geometry} of haircut(doc,rig,raw))append(null,name,[primitive(geometry)]);
nodes[66].children=[...children,51];
for(let i=56;i<64;i++)nodes[i]={name:'Reserved '+i};
for(let i=67;i<=78;i++)delete nodes[i].mesh;
const copied=new Map();
function copy(id){
  if(!copied.has(id)){
    const a=source.accessors[id];copied.set(id,write(read(id),a.type,a.componentType));
  }
  return copied.get(id);
}
for(const clip of doc.animations){
  rig.retarget(clip);
  for(const s of clip.samplers){
    s.input=copy(s.input);
    if(!master&&(s.values||source.accessors[s.output].type==='VEC4')){
      const q=s.values||read(s.output);
      s.output=write(Int16Array.from(q,v=>Math.round(v*32767)),'VEC4',5122,true);
    }else s.output=s.values?write(s.values,'VEC4',5126):copy(s.output);
    delete s.values;
  }
}
if(master){
  mkdirSync('output/playwright',{recursive:true});
  if(process.argv.includes('--bake')){
    const {bakePoses}=await import('./portrait-bake.mjs');
    await bakePoses(doc,write,process.argv[process.argv.indexOf('--bake')+1]);
  }
}
Object.assign(doc,{meshes,materials,accessors,bufferViews:views,buffers:[{byteLength:offset}]});
if(!master)doc.buffers.push({byteLength:decoded,extensions:{EXT_meshopt_compression:{fallback:true}}});
for(const list of [doc.extensionsUsed,doc.extensionsRequired]){
  if(master)list.splice(list.indexOf('EXT_meshopt_compression'),1);
  list.push('KHR_mesh_quantization');
}
const json=Buffer.from(JSON.stringify(doc)),data=Buffer.concat([json,Buffer.alloc((-json.length)&3,32)]);
const ints=(...values)=>Buffer.from(new Uint32Array(values).buffer);
const output=Buffer.concat([ints(0x46546c67,2,28+data.length+offset,data.length,0x4e4f534a),data,ints(offset,0x004e4942),...chunks]);
const packet=master?output:gzipSync(output,{level:9});
writeFileSync(master?'output/playwright/portrait-master.glb':new URL('operator-street.glb.gz',directory),packet);
const primitives=meshes.flatMap(m=>m.primitives);
console.log(primitives.length,'surfaces,',primitives.reduce((n,p)=>n+accessors[p.indices].count/3,0),'triangles,',packet.length,'bytes');