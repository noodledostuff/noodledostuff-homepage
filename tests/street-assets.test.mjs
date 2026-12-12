import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import test from 'node:test';
import {MeshoptDecoder} from 'meshoptimizer';

const models = new URL('../assets/models/',import.meta.url);
const maps = new URL('hong-kong-street/Maps/',models);

function glb(bytes) {
  const end = 20 + bytes.readUInt32LE(12);
  return {doc:JSON.parse(bytes.toString('utf8',20,end)),body:bytes.subarray(end+8)};
}

const digest = bytes => createHash('sha256').update(bytes).digest('hex');

function range(bytes, offset = 0, length) {
  assert.ok(offset >= 0 && offset + length <= bytes.length);
  return bytes.subarray(offset,offset+length);
}

test('the street character retains the photographed face, expression rig and all performances in one fetch',async()=>{
  const packet=readFileSync(new URL('operator-street.glb.gz',models));
  const {doc,body}=glb(gunzipSync(packet));
  const {doc:source,body:master}=glb(readFileSync(new URL('portrait-operator.glb',models)));
  assert.ok(packet.length<2100000);
  assert.ok(doc.buffers.every(b=>!b.uri));
  assert.equal(doc.buffers[0].byteLength,body.length);
  const primitives=doc.meshes.flatMap(m=>m.primitives);
  assert.ok(primitives.length<=16);
  assert.ok(primitives.reduce((sum,p)=>sum+doc.accessors[p.indices].count/3,0)<195000);
  function bytes(id){
    const view=doc.bufferViews[id];
    return range(body,view.byteOffset,view.byteLength);
  }
  for(const view of doc.bufferViews){
    const data=view.extensions?.EXT_meshopt_compression||view;
    assert.equal(data.buffer,0);
    assert.equal(range(body,data.byteOffset,data.byteLength).length,data.byteLength);
  }
  const material=doc.materials.find(m=>m.name==='Skin | frontal detail');
  const id=material.pbrMetallicRoughness.baseColorTexture.index;
  const face=doc.images[doc.textures[id].extensions.EXT_texture_webp.source];
  assert.deepEqual(bytes(face.bufferView),readFileSync(new URL('portrait-frontal.webp',models)));
  assert.ok(!doc.extras.surfacePacks[0].textures.some(([index])=>index===id));
  for(const pack of doc.extras.surfacePacks){
    const detail=readFileSync(new URL(pack.uri,models));
    for(const [texture,offset,length] of pack.textures){
      const image=doc.textures[texture].extensions.EXT_texture_webp.source;
      const view=source.bufferViews[source.images[image].bufferView];
      assert.equal(digest(range(detail,offset,length)),digest(range(master,view.byteOffset,view.byteLength)),doc.images[image].name);
    }
  }
  assert.ok(!doc.materials.some(m=>m.name.startsWith('Hair strand |')));
  assert.equal(doc.materials.filter(m=>m.name.startsWith('Eyewear |')).length,3);
  const [rig]=doc.skins;
  assert.equal(doc.skins.length,1);
  const base=source.skins[0].joints;
  assert.deepEqual(rig.joints.slice(0,base.length),base);
  const extra=['LeftForearmRoll','RightForearmRoll','LeftEye','RightEye'];
  assert.deepEqual(rig.joints.slice(base.length).map(id=>doc.nodes[id].name),extra);
  assert.equal(doc.accessors[rig.inverseBindMatrices].count,rig.joints.length);
  for(const side of ['Left','Right']){
    for(const [bone,length] of [['ForeArm',.286],['Hand',.248]]){
      const joint=doc.nodes.find(n=>n.name==='mixamorig:'+side+bone);
      assert.ok(Math.abs(Math.hypot(...joint.translation)-length)<1e-5);
    }
  }
  await MeshoptDecoder.ready;
  function data(i){
    const view=doc.bufferViews[doc.accessors[i].bufferView],ext=view.extensions?.EXT_meshopt_compression;
    if(!ext)return bytes(doc.accessors[i].bufferView);
    const decoded=Buffer.alloc(view.byteLength);
    MeshoptDecoder.decodeGltfBuffer(decoded,ext.count,ext.byteStride,range(body,ext.byteOffset,ext.byteLength),ext.mode,ext.filter);
    return decoded;
  }
  const faceMesh=doc.meshes[0],front=faceMesh.primitives.find(p=>doc.materials[p.material]===material);
  for(const side of ['Left','Right']){
    const blink=front.targets[faceMesh.extras.targetNames.indexOf('eyeBlink'+side)].POSITION;
    const positions=data(blink);
    let drop=0;
    for(let i=2;i<positions.length;i+=8)drop=Math.min(drop,positions.readInt16LE(i)/32767);
    assert.ok(drop<-.006,side+' upper eyelid must descend during a blink');
  }
  const used=new Set();
  for(const p of primitives){
    const a=p.attributes,count=doc.accessors[a.POSITION].count;
    for(const attr of Object.values(a))assert.equal(doc.accessors[attr].count,count);
    const joints=data(a.JOINTS_0),weights=data(a.WEIGHTS_0),normals=data(a.NORMAL);
    for(let i=0;i<count;i++){
      let total=0;
      for(let j=i*4;j<i*4+4;j++){
        assert.ok(joints[j]<rig.joints.length);
        total+=weights[j];
        if(weights[j])used.add(joints[j]);
      }
      assert.equal(total,255);
      const length=Math.hypot(...[0,2,4].map(k=>normals.readInt16LE(i*8+k)))/32767;
      assert.ok(Math.abs(1-length)<.0001);
    }
    const indices=data(p.indices);
    for(let i=0;i<indices.length;i+=2)assert.ok(indices.readUInt16LE(i)<count);
  }
  for(let k=base.length;k<rig.joints.length;k++)assert.ok(used.has(k),extra[k-base.length]);
  const cap=doc.meshes.find(m=>m.name==='Sculpted scalp').primitives[0];
  assert.equal(doc.materials[cap.material].alphaMode??'OPAQUE','OPAQUE');
  const indices=data(cap.indices),edges=new Set();
  for(let i=0;i<indices.length;i+=6){
    for(let k=0;k<3;k++){
      const a=indices.readUInt16LE(i+2*k),b=indices.readUInt16LE(i+2*((k+1)%3));
      assert.notEqual(a,b);
      const key=a+':'+b;
      assert.ok(!edges.has(key));
      edges.add(key);
    }
  }
  // Every oriented edge must have exactly one opposite edge, including the poles.
  for(const edge of edges)assert.ok(edges.has(edge.split(':').reverse().join(':')));
  const garment=primitives.find(p=>doc.materials[p.material].name.startsWith('Wardrobe | black cotton tee'));
  assert.ok(doc.accessors[garment.attributes.POSITION].count>source.accessors[source.meshes[12].primitives[0].attributes.POSITION].count);
  assert.deepEqual(doc.meshes[0].extras.targetNames,source.meshes[0].extras.targetNames);
  for(const p of doc.meshes[0].primitives)assert.equal(p.targets.length,51);
  assert.deepEqual(doc.animations.map(c=>c.name),source.animations.map(c=>c.name));
  for(const [i,clip] of doc.animations.entries()){
    assert.deepEqual(clip.channels.slice(0,-2),source.animations[i].channels);
    assert.deepEqual(clip.channels.slice(-2).map(c=>doc.nodes[c.target.node].name),extra.slice(0,2));
  }
});

test('the archived balanced portrait has a standalone face texture matching the detail pack',()=>{
  const start=glb(gunzipSync(readFileSync(new URL('portrait-v9-start.glb.gz',models)))).doc;
  const material=start.materials.find(m=>m.name==='Skin | frontal detail');
  const id=material.pbrMetallicRoughness.baseColorTexture.index;
  assert.equal(id,1);
  const pack=start.extras.surfacePacks.find(p=>p.textures.some(([index])=>id===index));
  const [,offset,size]=pack.textures.find(([index])=>index===id);
  const face=readFileSync(new URL('portrait-frontal.webp',models));
  assert.ok(face.length<100000);
  assert.deepEqual(face,range(readFileSync(new URL(pack.uri,models)),offset,size));
});

function checkGeometryBuffer(doc,directory) {
  const index = doc.buffers.findIndex(b => b.uri?.endsWith('-geometry.bin.gz'));
  assert.ok(index >= 0);
  const buffer = doc.buffers[index];
  const bytes = gunzipSync(readFileSync(new URL(buffer.uri,directory)));
  assert.equal(bytes.length,buffer.byteLength);
  for (const view of doc.bufferViews) {
    for (const source of [view,view.extensions?.EXT_meshopt_compression]) {
      if (source?.buffer === index) range(bytes,source.byteOffset,source.byteLength);
    }
  }
}

test('the opening street resolves to the same geometry and full-detail images as the standalone scene',()=>{
  const original = JSON.parse(readFileSync(new URL('crossing.gltf',maps),'utf8'));
  const {doc,body} = glb(gunzipSync(readFileSync(new URL('street-v8-start.glb.gz',maps))));
  checkGeometryBuffer(doc,maps);
  const files = new Map();
  function file(uri) {
    if (!files.has(uri)) files.set(uri,readFileSync(new URL(uri,maps)));
    return files.get(uri);
  }
  // Mesh quantization can add transform nodes. Every placed primitive must survive.
  function instances(scene) {
    return scene.nodes.filter(n => n.mesh !== undefined).flatMap(n =>
      scene.meshes[n.mesh].primitives.map(p => [
        scene.materials[p.material].name,scene.accessors[p.indices].count,
      ].join('/'))).sort();
  }
  assert.deepEqual(instances(doc),instances(original));
  function finalImages(scene) {
    const images = scene.textures.map(t=>{
      const image = scene.images[t.extensions.EXT_texture_webp.source];
      const view = scene.bufferViews[image.bufferView], uri = scene.buffers[view.buffer].uri;
      return [image.name,digest(range(uri ? file(uri) : body,view.byteOffset,view.byteLength))];
    });
    for (const pack of scene.extras.surfacePacks) {
      for (const [index,offset,length] of pack.textures) images[index][1] = digest(range(file(pack.uri),offset,length));
    }
    return images.sort(([a],[b])=>a.localeCompare(b));
  }
  assert.deepEqual(finalImages(doc),finalImages(original));
});

test('the archived scan packs retain the triangle count, expressions, performances and original images',()=>{
  function portrait({doc,body}) {
    // The socket placeholders are replaced by the separately loaded studio kit.
    const meshes = doc.nodes.filter(n=>n.mesh!==undefined).map(n=>doc.meshes[n.mesh]).filter(m=>!m.name?.startsWith('Equipment '));
    const primitives = meshes.flatMap(m=>m.primitives);
    const images = doc.images.map(i=>{
      const view = doc.bufferViews[i.bufferView];
      return digest(range(body,view.byteOffset,view.byteLength));
    });
    for (const pack of doc.extras?.surfacePacks || []) {
      const bytes = readFileSync(new URL(pack.uri,models));
      for (const [index,offset,length] of pack.textures) {
        images[doc.textures[index].extensions.EXT_texture_webp.source] = digest(range(bytes,offset,length));
      }
    }
    return {
      triangles:primitives.reduce((sum,p)=>sum+doc.accessors[p.indices].count/3,0),
      expressions:meshes.flatMap(m=>m.extras?.targetNames || []).sort(),
      clips:doc.animations.map(a=>a.name).sort(),
      images:images.sort(),
    };
  }
  const original = glb(readFileSync(new URL('portrait-operator.glb',models)));
  for (const version of [8,9]) {
    const packed=glb(gunzipSync(readFileSync(new URL('portrait-v'+version+'-start.glb.gz',models))));
    checkGeometryBuffer(packed.doc,models);
    for(const [mesh,primitives] of packed.doc.extras.hairDetail?.meshes || [])packed.doc.meshes[mesh].primitives=primitives;
    assert.deepEqual(portrait(packed),portrait(original));
  }
});

test('every expression used by the opening performances is available at the first draw',()=>{
  const {doc} = glb(gunzipSync(readFileSync(new URL('portrait-v9-start.glb.gz',models))));
  const {buffer,views} = doc.extras.deferredExpressions;
  const detail = gunzipSync(readFileSync(new URL(doc.buffers[buffer].uri,models)));
  assert.equal(detail.length,doc.buffers[buffer].byteLength);
  const deferred = new Set(views);
  for (const i of deferred) {
    const packed = doc.bufferViews[i].extensions.EXT_meshopt_compression;
    assert.equal(packed.buffer,buffer);
    range(detail,packed.byteOffset,packed.byteLength);
  }
  const geometry = gunzipSync(readFileSync(new URL(doc.buffers.find(b=>b.uri?.endsWith('-geometry.bin.gz')).uri,models)));
  for (const clip of doc.animations.filter(a=>a.name.startsWith('Portrait '))) {
    for (const {target,sampler} of clip.channels.filter(c=>c.target.path === 'weights')) {
      const weights = doc.accessors[clip.samplers[sampler].output];
      assert.equal(weights.componentType,5126);
      const view = doc.bufferViews[weights.bufferView];
      const offset = (view.byteOffset || 0) + (weights.byteOffset || 0);
      const mesh = doc.meshes[doc.nodes[target.node].mesh];
      for (const {targets} of mesh.primitives) {
        for (let i = 0; i < weights.count; i++) {
          if (geometry.readFloatLE(offset+4*i) !== 0) {
            assert.ok(!deferred.has(doc.accessors[targets[i%targets.length].POSITION].bufferView),clip.name);
          }
        }
      }
    }
  }
});

test('full portrait hair restores the original compressed attribute and index streams',()=>{
  const open=version=>glb(gunzipSync(readFileSync(new URL('portrait-v'+version+'-start.glb.gz',models)))).doc;
  const before=open(8),after=open(9);
  function compressedViews(doc){
    const cache=new Map();
    return index=>{
      const accessor=doc.accessors[index],view=doc.bufferViews[accessor.bufferView];
      const data=view.extensions?.EXT_meshopt_compression || view,uri=doc.buffers[data.buffer].uri;
      if(!cache.has(uri))cache.set(uri,gunzipSync(readFileSync(new URL(uri,models))));
      return digest(range(cache.get(uri),data.byteOffset||0,data.byteLength));
    };
  }
  const original=compressedViews(before),restored=compressedViews(after);
  for(const [index,primitives] of after.extras.hairDetail.meshes){
    assert.deepEqual(primitives,before.meshes[index].primitives);
    for(const part of primitives)for(const id of [part.indices,...Object.values(part.attributes)]){
      assert.deepEqual(after.accessors[id],before.accessors[id]);
      assert.equal(restored(id),original(id));
    }
  }
});

test('streamed street reconstructs every original vertex, index and instance',async()=>{
  const {prepareLayout}=await import('../assets/js/street-layout-worker.js');
  const packet=name=>Uint8Array.from(readFileSync(new URL(name,maps))).buffer;
  const source=packet('street-layout-v1.bin.gz'),opening=packet('street-entry-v1.bin.gz');
  assert.ok(opening.byteLength<source.byteLength);
  const [entry]=await prepareLayout({data:opening});
  const [complete]=await prepareLayout({data:{entry:entry.entryPacket,tail:packet(entry.continuation)}});
  const [original]=await prepareLayout({data:source});
  assert.deepEqual(complete,original);
  // The GPU keeps existing buffers when a batch already contains every triangle.
  for(const [id,batch] of entry.geometry.entries()){
    if(batch.i.array.length===original.geometry[id].i.array.length)assert.deepEqual(batch,original.geometry[id]);
  }
});

test('worker street batches preserve the placed triangles in the original crossing',()=>{
  const packet=gunzipSync(readFileSync(new URL('street-layout-v1.bin.gz',maps)));
  const layout=JSON.parse(packet.toString('utf8',4,4+packet.readUInt32LE(0)));
  const {doc}=glb(gunzipSync(readFileSync(new URL('street-v8-start.glb.gz',maps))));
  const expected=doc.nodes.reduce((total,node)=>total+(doc.meshes[node.mesh]?.primitives || [])
    .reduce((sum,part)=>sum+doc.accessors[part.indices].count,0),0);
  const actual=layout.nodes.reduce((total,node)=>{
    if(node.m < -1)return total; // The two portfolio billboards are added by the runtime.
    const ids=node.parts ? node.parts.map(([id])=>id) : [node.g];
    const copies=node.instances ? node.instances[2] : 1;
    return total+copies*ids.reduce((sum,id)=>sum+layout.geometry[id].i[2],0);
  },0);
  assert.equal(actual,expected);
});

test('the opening packet contains the original sky, radiance, project art and roof depth byte for byte',()=>{
  const packet=readFileSync(new URL('opening-images-v3.bin',maps));
  const files=['../shanghai-opening.webp','crossing-light-opening.webp','../textures/billboard-parallel-phantasia.webp',
    '../textures/billboard-angela-pang-growth.webp','rain-roofs.webp'];
  let offset=4*files.length;
  for(const [i,name] of files.entries()){
    const length=packet.readUInt32LE(i*4);
    assert.equal(digest(range(packet,offset,length)),digest(readFileSync(new URL(name,maps))));
    offset+=length;
  }
  assert.equal(offset,packet.length);
});
