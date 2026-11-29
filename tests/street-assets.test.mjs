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

test('the opening street resolves to the same geometry and full-detail images as the standalone scene',()=>{
  const original = JSON.parse(readFileSync(new URL('crossing.gltf',maps),'utf8'));
  const {doc,body} = glb(gunzipSync(readFileSync(new URL('crossing-opening.glb.gz',maps))));
  const files = new Map();
  function file(uri) {
    if (!files.has(uri)) files.set(uri,readFileSync(new URL(uri,maps)));
    return files.get(uri);
  }
  assert.deepEqual(doc.meshes,original.meshes);
  assert.deepEqual(doc.nodes,original.nodes);
  const geometry = file(original.buffers[0].uri);
  assert.ok(body.subarray(0,geometry.length).equals(geometry));
  function finalImages(scene) {
    const images = scene.textures.map(t=>{
      const image = scene.images[t.extensions.EXT_texture_webp.source];
      const view = scene.bufferViews[image.bufferView], uri = scene.buffers[view.buffer].uri;
      return digest(range(uri ? file(uri) : body,view.byteOffset,view.byteLength));
    });
    for (const pack of scene.extras.surfacePacks) {
      for (const [index,offset,length] of pack.textures) images[index] = digest(range(file(pack.uri),offset,length));
    }
    return images;
  }
  assert.deepEqual(finalImages(doc),finalImages(original));
});

test('the runtime portrait retains the triangle count, expressions, performances and original images',()=>{
  function portrait({doc,body}) {
    const meshes = doc.nodes.filter(n=>n.mesh!==undefined).map(n=>doc.meshes[n.mesh]);
    const primitives = meshes.flatMap(m=>m.primitives);
    return {
      triangles:primitives.reduce((sum,p)=>sum+doc.accessors[p.indices].count/3,0),
      expressions:meshes.flatMap(m=>m.extras?.targetNames || []).sort(),
      clips:doc.animations.map(a=>a.name).sort(),
      images:doc.images.map(i=>{
        const view = doc.bufferViews[i.bufferView];
        return digest(range(body,view.byteOffset,view.byteLength));
      }).sort(),
    };
  }
  const original = glb(readFileSync(new URL('portrait-operator.glb',models)));
  const packed = glb(gunzipSync(readFileSync(new URL('portrait-operator.glb.gz',models))));
  assert.deepEqual(portrait(packed),portrait(original));
});
