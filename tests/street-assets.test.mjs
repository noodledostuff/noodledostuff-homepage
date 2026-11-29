import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import test from 'node:test';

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

test('the runtime portrait retains the triangle count, expressions, performances and original images',()=>{
  function portrait({doc,body}) {
    const meshes = doc.nodes.filter(n=>n.mesh!==undefined).map(n=>doc.meshes[n.mesh]);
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
  const packed = glb(gunzipSync(readFileSync(new URL('portrait-v8-start.glb.gz',models))));
  checkGeometryBuffer(packed.doc,models);
  assert.deepEqual(portrait(packed),portrait(original));
});

test('every expression used by the opening performances is available at the first draw',()=>{
  const {doc} = glb(gunzipSync(readFileSync(new URL('portrait-v8-start.glb.gz',models))));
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
