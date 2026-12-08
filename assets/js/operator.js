import {attention} from './portrait-attention.js';
import * as T from '../vendor/three/three.module.min.js';
import {MeshoptDecoder} from '../vendor/meshoptimizer/meshopt_decoder.module.js';
import {sceneLoader} from './street-loader.js';
import {preparedAsset} from './street-layout.js';
import {packedGeometry,sceneBuffer,streetBoot} from './street-boot.js?v=roof-1';

// The face is driven by relative position shapes. Blend each expression once per
// animation tick so the mirror and portrait passes share the same vertex buffer.
function liveFace(mesh) {
  const source = mesh.geometry, shapes = source.morphAttributes.position;
  if (!source.morphTargetsRelative || !shapes?.length || Object.keys(source.morphAttributes).length !== 1) return;
  function positions(attribute) {
    const result = new Float32Array(attribute.count * 3);
    for (let i = 0, j = 0; i < attribute.count; i++) {
      result[j++] = attribute.getX(i);
      result[j++] = attribute.getY(i);
      result[j++] = attribute.getZ(i);
    }
    return result;
  }
  const base = positions(source.attributes.position);
  const output = new T.BufferAttribute(base.slice(),3).setUsage(T.DynamicDrawUsage);
  const geometry = new T.BufferGeometry();
  geometry.setIndex(source.index);
  for (const [name,value] of Object.entries(source.attributes)) geometry.setAttribute(name,value);
  geometry.setAttribute('position',output);
  geometry.groups = source.groups;
  mesh.geometry = geometry;
  const deltas = [], previous = new Float32Array(shapes.length).fill(NaN);
  return (reset = false) => {
    if (reset) {
      deltas.length = 0;
      previous.fill(NaN);
    }
    const weights = mesh.morphTargetInfluences;
    if (previous.every((v,i) => v === Math.fround(weights[i]))) return;
    previous.set(weights);
    output.array.set(base);
    for (let i = 0; i < weights.length; i++) {
      const weight = weights[i];
      if (!weight) continue;
      if (!deltas[i]) {
        const values = positions(shapes[i]);
        let begin = 0, end = values.length;
        while (begin < end && values[begin] === 0) begin++;
        while (end > begin && values[end-1] === 0) end--;
        deltas[i] = {begin,values:values.slice(begin,end)};
      }
      const {begin,values} = deltas[i];
      for (let j = 0; j < values.length; j++) output.array[begin+j] += weight * values[j];
    }
    output.needsUpdate = true;
  };
}

export async function createOperator(compact = false, progressive = false){
  const loader = sceneLoader().setMeshoptDecoder(MeshoptDecoder).register(packedGeometry);
  const directory = new URL('../models/',import.meta.url);
  const model = compact ? 'portrait-operator-compact.glb' : 'portrait-operator.glb?v=street-studio-2';
  const original = () => loader.loadAsync(new URL(model,directory).href);
  async function startPortrait(){
    const data=await streetBoot?.portrait;
    if(!data)return sceneBuffer(new URL('portrait-v8-start.glb.gz',directory)).then(bytes=>loader.parseAsync(bytes,directory.href));
    const prepared=sceneLoader().setMeshoptDecoder(MeshoptDecoder)
      .register(parser=>packedGeometry(parser,data.geometry)).register(parser=>preparedAsset(parser,data));
    return prepared.parseAsync(data.glb,directory.href);
  }
  const file = !compact && 'DecompressionStream' in globalThis
    ? await startPortrait().catch(original)
    : await original();
  const root=file.scene;
  const mixer=new T.AnimationMixer(root);
  const action=name=>mixer.clipAction(T.AnimationClip.findByName(file.animations,name)).play();
  const arrival=action('Portrait arrival');
  const idle=action('Portrait listening');
  const attentionTracks = attention.map((angles,index) => {
    const times = [], values = [], rotation = new T.Quaternion(), euler = new T.Euler();
    for (let i=0; i<angles.length; i+=3) {
      const rad = Math.PI/1800;
      euler.set(angles[i]*rad,angles[i+1]*rad,angles[i+2]*rad,'ZYX');
      rotation.setFromEuler(euler);
      times.push(i/36); values.push(rotation.x,rotation.y,rotation.z,rotation.w);
    }
    return new T.QuaternionKeyframeTrack('mixamorig'+(index ? 'Head' : 'Neck')+'.quaternion',times,values);
  });
  const listening = mixer.clipAction(new T.AnimationClip('Listening gaze',-1,attentionTracks,T.AdditiveAnimationBlendMode)).play();
  const disciplines=['cinema','edit','model','mocap','live'];
  let entrance=arrival,discipline=false,selectedSkill='';
  arrival.setEffectiveWeight(0);
  const faces=[];
  const joints=[],expressions=[],hairMultisample={value:false};
  const whiteMap = new T.DataTexture(new Uint8Array([255,255,255,255]),1,1);
  whiteMap.needsUpdate = true;
  root.traverse(node=>{
    if (!compact && node.isSkinnedMesh && !node.material.map) {
      const name = node.material.name;
      if (name.startsWith('Hair strand |') || name === 'Eyewear | nose pads') node.material.map = whiteMap;
    }
    if(node.isBone)joints.push({node,p:new T.Vector3(),q:new T.Quaternion()});
    if(node.isSkinnedMesh) {
      node.frustumCulled=false;
      // The opaque portrait writes depth. Sorting it only needs a depth hint;
      // walking every posed hair vertex for a culling sphere stalls the first mirror pass.
      if(!node.material.transparent && node.material.name!=='Eyewear | clear coated optical glass'){
        node.boundingSphere=node.geometry.boundingSphere?.clone() || null;
      }
    }
    if(node.morphTargetInfluences) {
      expressions.push({node,previous:[...node.morphTargetInfluences]});
      const update = !compact && liveFace(node);
      if (update) faces.push(update);
    }
    const hair=node.material;
    if(hair?.name.startsWith('Hair |') && hair.alphaTest>0){
      hair.map.anisotropy=compact ? 2 : 8;
      hair.roughness=.55;
      hair.sheen=.38;
      hair.sheenColor.set(0x918aaa);
      hair.sheenRoughness=.52;
      if(hair.name==='Hair | separated navy fiber clumps'){
        // The fiber atlas runs lengthwise along V.
        hair.anisotropy=.54;
        hair.anisotropyRotation=Math.PI/2;
      }
      // Use fractional strand coverage in the multisampled portrait pass and a cutout in reflections.
      const multisample=hairMultisample;
      node.onBeforeRender=renderer=>{
        multisample.value=(renderer.getRenderTarget()?.samples||0)>1;
        hair.alphaToCoverage=multisample.value;
      };
      hair.onBeforeCompile=shader=>{
        shader.uniforms.hairMultisample=multisample;
        shader.fragmentShader='uniform bool hairMultisample;\n'+shader.fragmentShader;
        shader.fragmentShader=shader.fragmentShader.replace('#include <alphatest_fragment>',`
          float coverage=diffuseColor.a;
          if(hairMultisample){
            float width=max(fwidth(coverage),0.18);
            coverage=smoothstep(alphaTest-width,alphaTest+width,coverage);
            if(coverage<0.006)discard;
          }else if(coverage<alphaTest)discard;
        `).replace('#include <opaque_fragment>',`#include <opaque_fragment>
          if(hairMultisample)gl_FragColor.a=coverage;`);
      };
    }
    if(node.material?.name==='Eyewear | clear coated optical glass'){
      // The actor and street render in separate passes. Sample the street probe on the
      // optical surfaces and let the existing color buffer show through the lenses.
      const lens=node.material;
      lens.transmission=0;
      lens.metalness=1;
      lens.transparent=true;
      lens.depthWrite=false;
      lens.side=T.FrontSide;
      node.renderOrder=2;
      lens.onBeforeCompile=shader=>{
        shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>', `
          float viewCos=clamp(dot(normal,normalize(vViewPosition)),0.0,1.0);
          float fresnel=0.035+0.78*pow(1.0-viewCos,5.0);
          float highlight=smoothstep(1.0,4.0,max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b));
          diffuseColor.a=clamp(fresnel+0.15*highlight,0.0,0.85);
          #include <opaque_fragment>
        `);
      };
    }
  });
  // Crossfading two planted poses in joint space can arc a sole through the road.
  // Project the blended knees back onto the two planted ankle targets during transitions.
  const plants=[];
  const hipPos=new T.Vector3(),kneePos=new T.Vector3(),anklePos=new T.Vector3();
  const target=new T.Vector3(),axis=new T.Vector3(),bend=new T.Vector3(),kneeTarget=new T.Vector3();
  const before=new T.Vector3(),after=new T.Vector3(),pivot=new T.Vector3();
  const turn=new T.Quaternion(),world=new T.Quaternion(),parentRotation=new T.Quaternion();
  function aimJoint(joint,child,point){
    joint.getWorldPosition(pivot);
    child.getWorldPosition(before).sub(pivot).normalize();
    after.copy(point).sub(pivot).normalize();
    turn.setFromUnitVectors(before,after).multiply(joint.getWorldQuaternion(world));
    joint.quaternion.copy(joint.parent.getWorldQuaternion(parentRotation).invert().multiply(turn));
  }
  function reachJointChain(upperJoint,lowerJoint,tip,goal){
    upperJoint.getWorldPosition(hipPos);lowerJoint.getWorldPosition(kneePos);tip.getWorldPosition(anklePos);
    const upper=hipPos.distanceTo(kneePos),lower=kneePos.distanceTo(anklePos);
    axis.copy(goal).sub(hipPos);
    const reach=T.MathUtils.clamp(axis.length(),Math.abs(upper-lower)+.000001,upper+lower-.000001);
    axis.normalize();bend.copy(kneePos).sub(hipPos);
    bend.addScaledVector(axis,-bend.dot(axis)).normalize();
    const along=(upper*upper-lower*lower+reach*reach)/(2*reach);
    kneeTarget.copy(hipPos).addScaledVector(axis,along).addScaledVector(bend,Math.sqrt(Math.max(0,upper*upper-along*along)));
    aimJoint(upperJoint,lowerJoint,kneeTarget);aimJoint(lowerJoint,tip,goal);
  }
  function plantFeet(){
    for(const {thigh,shin,foot,anchor,rotation} of plants){
      root.localToWorld(target.copy(anchor));
      reachJointChain(thigh,shin,foot,target);
      const facing=root.getWorldQuaternion(world).multiply(rotation);
      foot.quaternion.copy(shin.getWorldQuaternion(parentRotation).invert().multiply(facing));
    }
  }
  const forearm=root.getObjectByName('mixamorigRightForeArm'),hand=root.getObjectByName('mixamorigRightHand');
  const headBone=root.getObjectByName('mixamorigHead'),handTarget=new T.Vector3(),anchor=new T.Vector3();
  const authoredForearm=new T.Quaternion();
  let gripAdjusted=false;
  function aimGrip(weight){
    if(!weight || (selectedSkill!=='live' && selectedSkill!=='mocap'))return;
    authoredForearm.copy(forearm.quaternion);gripAdjusted=true;
    hand.getWorldPosition(handTarget);
    if(selectedSkill==='live'){
      headBone.getWorldPosition(anchor);
      handTarget.x+=weight*(anchor.x-handTarget.x)*.65;
      handTarget.y-=weight*.042;
      handTarget.z+=weight*.038;
    }else{
      handTarget.x-=weight*.19;
      handTarget.z+=weight*.09;
    }
    aimJoint(forearm,hand,handTarget);
  }
  const supportArm=root.getObjectByName('mixamorigLeftArm'),supportElbow=root.getObjectByName('mixamorigLeftForeArm');
  const supportHand=root.getObjectByName('mixamorigLeftHand'),palm=root.getObjectByName('mixamorigLeftHandMiddle1');
  const gripFingers=['Thumb','Index','Middle','Ring','Pinky'].map(name=>({
    name,bones:[1,2,3].map(i=>root.getObjectByName('mixamorigLeftHand'+name+i))
  })).filter(finger=>finger.bones.every(Boolean));
  const supportJoints=[supportArm,supportElbow,supportHand,...gripFingers.flatMap(finger=>finger.bones.slice(0,2))];
  const supportRotations=supportJoints.map(()=>new T.Quaternion());
  const handRotation=new T.Quaternion(),supportPoint=new T.Vector3();
  let lensSupport,supportAdjusted=false;
  function supportLens(weight){
    if(!weight || selectedSkill!=='cinema')return;
    lensSupport??=root.getObjectByName('Lens_support');
    if(!lensSupport)return;
    // This contact point follows the barrel through the photographer's full performance.
    lensSupport.getWorldPosition(supportPoint);
    palm.getWorldPosition(before);
    supportHand.getWorldPosition(anklePos);
    target.copy(supportPoint).sub(before).multiplyScalar(weight).add(anklePos);
    supportJoints.forEach((bone,i)=>supportRotations[i].copy(bone.quaternion));
    supportAdjusted=true;supportHand.getWorldQuaternion(handRotation);
    reachJointChain(supportArm,supportElbow,supportHand,target);
    supportHand.quaternion.copy(supportElbow.getWorldQuaternion(parentRotation).invert().multiply(handRotation));
    for(const {name,bones} of gripFingers){
      const guides=lensSupport.userData.fingerTargets?.[name];
      if(!guides)continue;
      for(let i=0;i<2;i++){
        lensSupport.parent.localToWorld(target.fromArray(guides[i]));
        bones[i+1].getWorldPosition(handTarget).lerp(target,weight);
        aimJoint(bones[i],bones[i+1],handTarget);
      }
    }
  }
  function begin(selection=false){
    entrance.setEffectiveWeight(0);
    discipline=disciplines.includes(selection);
    selectedSkill=discipline ? selection : '';
    const clip=discipline ? 'Discipline '+selection : selection===true ? 'Portrait presentation' : 'Portrait arrival';
    entrance=action(clip);
    if(!discipline){entrance.setLoop(T.LoopOnce,1);entrance.clampWhenFinished=true;}
    for(const {node,previous} of expressions)previous.splice(0,previous.length,...node.morphTargetInfluences);
    for(const {node,p,q} of joints){p.copy(node.position);q.copy(node.quaternion);}
  }
  function pose(seconds,elapsed,still){
    const duration=entrance.getClip().duration;
    const playing=Number.isFinite(elapsed) && !still;
    const idleWeight=discipline ? 0 : playing ? T.MathUtils.smoothstep(elapsed,duration-.22,duration) : 1;
    entrance.time=discipline ? (playing ? elapsed%duration : duration*.40) : playing ? Math.min(duration,elapsed) : 0;
    const idleTime=playing ? Math.max(0,elapsed-duration+.22) : seconds;
    idle.time=idleTime%idle.getClip().duration;
    idle.setEffectiveWeight(idleWeight);
    entrance.setEffectiveWeight(1-idleWeight);
    listening.time=seconds%listening.getClip().duration;
    listening.setEffectiveWeight(still ? 0 : idleWeight);
    if(supportAdjusted){supportJoints.forEach((bone,i)=>bone.quaternion.copy(supportRotations[i]));supportAdjusted=false;}
    if(gripAdjusted){forearm.quaternion.copy(authoredForearm);gripAdjusted=false;}
    mixer.update(0);
    // A second selection can interrupt any frame of the preceding clip.
    if(playing && elapsed<.24){
      const previous=1-T.MathUtils.smoothstep(elapsed,0,.24);
      for(const {node,p,q} of joints){node.position.lerp(p,previous);node.quaternion.slerp(q,previous);}
      for(const face of expressions)face.node.morphTargetInfluences.forEach((v,i,arr)=>{
        arr[i]=T.MathUtils.lerp(v,face.previous[i],previous);
      });
    }
    const gripWeight=playing ? T.MathUtils.smoothstep(elapsed,0,.28) : 1;
    aimGrip(gripWeight);supportLens(gripWeight);
    for (const update of faces) update();
    if(playing && (elapsed<.24 || (idleWeight>0 && idleWeight<1)))plantFeet();
  }
  let expressionRequest, expressionsReady = !file.parser.json.extras?.deferredExpressions;
  async function loadExpressions() {
    const {parser} = file;
    const deferred = parser.json.extras?.deferredExpressions;
    if (!deferred) return true;
    const source = await sceneBuffer(new URL(parser.json.buffers[deferred.buffer].uri,directory));
    for (const i of deferred.views) {
      const packed = parser.json.bufferViews[i].extensions.EXT_meshopt_compression;
      const destination = await parser.getDependency('bufferView',i);
      const bytes = new Uint8Array(source,packed.byteOffset,packed.byteLength);
      MeshoptDecoder.decodeGltfBuffer(new Uint8Array(destination),packed.count,packed.byteStride,bytes,packed.mode,packed.filter);
    }
    if(file.animations.length<parser.json.animations.length){
      const remaining=parser.json.animations.flatMap((clip,i)=>clip.name.startsWith('Discipline ') ? [parser.getDependency('animation',i)] : []);
      file.animations.push(...await Promise.all(remaining));
    }
    for (const update of faces) update(true);
    expressionsReady = true;
    return true;
  }
  let hairRequest;
  async function loadHair(){
    const {parser}=file, detail=parser.json.extras?.hairDetail;
    if(!detail)return true;
    const url=new URL(parser.json.buffers[detail.buffer].uri,directory);
    parser.cache.add('buffer:'+detail.buffer,Promise.resolve(await sceneBuffer(url)));
    const fitted=new Map();
    root.traverse(node=>{
      const part=parser.associations.get(node);
      if(node.isMesh && part?.meshes!==undefined)fitted.set(part.meshes+'/'+(part.primitives || 0),node);
    });
    for(const [index,primitives] of detail.meshes) {
      parser.json.meshes[index].primitives=primitives;
      const full=await parser.loadMesh(index);
      const meshes=full.isMesh ? [full] : full.children;
      meshes.forEach((mesh,i)=>{
        const existing=fitted.get(index+'/'+i);
        if(!existing)throw Error('Missing hair surface '+index+'/'+i);
        const old=existing.geometry;
        existing.geometry=mesh.geometry;
        old.dispose();
      });
    }
    return true;
  }
  function restoreHair(){
    return hairRequest ||= loadHair().catch(error=>{hairRequest=null;throw error;});
  }
  function restoreExpressions() {
    return expressionRequest ||= loadExpressions().catch(error => {
      expressionRequest = null;
      throw error;
    });
  }
  if (!progressive) await Promise.all([restoreExpressions(),restoreHair()]);
  pose(0,Infinity,true);
  for(const side of ['Left','Right']){
    const bone=suffix=>root.getObjectByName('mixamorig'+side+suffix);
    const foot=bone('Foot');
    plants.push({thigh:bone('UpLeg'),shin:bone('Leg'),foot,
      anchor:root.worldToLocal(foot.getWorldPosition(new T.Vector3())),
      rotation:root.getWorldQuaternion(new T.Quaternion()).invert().multiply(foot.getWorldQuaternion(new T.Quaternion()))});
  }
  begin();
  return {root,begin,pose,restoreHair,restoreExpressions,get expressionsReady(){return expressionsReady;},parser:file.parser,get duration(){return entrance.getClip().duration;},head:root.getObjectByName('mixamorigHead'),wrist:root.getObjectByName('mixamorigRightHand'),hips:root.getObjectByName('mixamorigHips')};
}
