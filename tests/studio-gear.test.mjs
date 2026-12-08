import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {unpackPacket} from '../assets/js/street-packet.js';
import * as T from '../assets/vendor/three/three.module.min.js';
import {studioGear} from '../assets/js/studio-gear.js';

const keys=['cinema','edit','model','mocap','live'];

function characterProps(){
  const root=new T.Group();
  for(const key of [...keys,'model_slate']){
    const socket=new T.Group(),prop=new T.Group();
    prop.visible=false;socket.name='Grip_'+key;prop.name='Kit_'+key;root.add(socket);socket.add(prop);
  }
  return root;
}

const docs=Object.fromEntries(keys.map(key=>{
  const bytes=gunzipSync(readFileSync(new URL('../assets/models/equipment/'+key+'.glb.gz',import.meta.url)));
  return [key,JSON.parse(bytes.toString('utf8',20,20+bytes.readUInt32LE(12)))];
}));
test('equipment decodes to the same GLB with native gzip, the fallback decoder, or HTTP decompression',async ()=>{
  const compressed=readFileSync(new URL('../assets/models/equipment/live.glb.gz',import.meta.url));
  const original=gunzipSync(compressed);
  assert.deepEqual(Buffer.from(await unpackPacket(compressed)),original);
  const descriptor=Object.getOwnPropertyDescriptor(globalThis,'DecompressionStream');
  try{
    Object.defineProperty(globalThis,'DecompressionStream',{value:undefined,configurable:true});
    assert.deepEqual(Buffer.from(await unpackPacket(compressed)),original);
    assert.deepEqual(Buffer.from(await unpackPacket(original)),original);
  }finally{Object.defineProperty(globalThis,'DecompressionStream',descriptor);}
});
function equipment(doc){
  const model=new T.Group();
  const groups=doc.nodes.map(node=>{
    const group=new T.Group();group.name=node.name;
    for(const part of doc.meshes[node.mesh]?.primitives || []){
      assert.ok(doc.accessors[part.attributes.POSITION].count>0);
      const material=new T.MeshStandardMaterial();
      material.name=doc.materials[part.material].name;
      const geometry=new T.BufferGeometry();
      if(material.name==='Retroreflective ceramic'){
        geometry.setAttribute('position',new T.Float32BufferAttribute([0,0,0,.02,.12,.01],3));
      }
      group.add(new T.Mesh(geometry,material));
    }
    return group;
  });
  doc.nodes.forEach((node,i)=>node.children?.forEach(child=>groups[i].add(groups[child])));
  for(const i of doc.scenes[doc.scene || 0].nodes)model.add(groups[i]);
  return model;
}

test('switching disciplines reveals one stage and its socket-mounted props, including the drawing slate',()=>{
  const scene=new T.Scene(),actor=new T.Scene(),character=characterProps();
  actor.add(character);
  const street=new T.Group();
  const {mount,show:equip}=studioGear(scene,actor,character,street);
  const sets=new Set();
  for(const key of keys){
    mount(key,equipment(docs[key]));
    equip(key,0,.04,false);
    const active=scene.children.filter(n=>n.isGroup&&n.visible);
    assert.equal(active.length,1);sets.add(active[0]);
    const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <opaque_fragment>'};
    let material;active[0].traverse(n=>{if(n.material?.isMeshStandardMaterial)material=n.material;});
    material.onBeforeCompile(shader);
    assert.ok(shader.uniforms.kitPhase.value>0&&shader.uniforms.kitPhase.value<1);
    equip(key,0,0,true);
    assert.equal(shader.uniforms.kitPhase.value,1);
    const powers=parent=>parent.children.filter(n=>n.isSpotLight).map(l=>l.intensity);
    assert.deepEqual(powers(actor),powers(street));
    assert.ok(powers(street).some(n=>n>0));
    if(key==='cinema'){
      assert.ok(powers(street).filter(n=>n>5).length===2);
      equip(key,0,0,true,true,'off');
      assert.equal(powers(street)[0],0);
      assert.ok(powers(street)[1]>0);
      assert.deepEqual(powers(actor),powers(street));
      equip(key,0,0,true,true,'on');
      assert.ok(powers(street)[0]>0);
    }
    for(const slot of [...keys,'model_slate']){
      const mesh=character.getObjectByName('Kit_'+slot);
      assert.equal(mesh.visible,slot.split('_')[0]===key);
      assert.equal(mesh.parent.name,'Grip_'+slot);
    }
  }
  const lines=scene.getObjectByName('Tracking rays'),lock=scene.getObjectByName('Tracked marker');
  equip('mocap',1,0,true,true);
  assert.equal(lines.visible,true);
  const tip=i=>{const matrix=new T.Matrix4();lines.getMatrixAt(i,matrix);return new T.Vector3(0,.5,0).applyMatrix4(matrix);};
  assert.ok(tip(0).distanceTo(tip(1))<1e-6);
  assert.ok(tip(0).distanceTo(lock.position)<1e-6);
  character.position.x+=.2;
  const previous=tip(0);equip('mocap',2,0,true,true);
  assert.ok(Math.abs(tip(0).x-previous.x-.2)<1e-6);
  equip('mocap',2,0,true,false);assert.equal(lines.visible,false);
  assert.equal(sets.size,5);
  assert.ok(Object.values(docs).some(doc=>doc.materials.some(m=>m.pbrMetallicRoughness.metallicRoughnessTexture)));
  assert.ok(Object.values(docs).some(doc=>doc.materials.some(m=>m.emissiveTexture)));
  equip('',1,0,true);
  assert.ok([...keys,'model_slate'].every(k=>!character.getObjectByName('Kit_'+k).visible));
});
