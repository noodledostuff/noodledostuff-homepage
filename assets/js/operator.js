import {MeshoptDecoder} from '../vendor/meshoptimizer/meshopt_decoder.module.js';
import {dressOperator,lightSkin,groom} from './portrait-surfaces.js';
import {preparedAsset} from './street-layout.js';
import {attention} from './portrait-attention.js';
import {fingerPoses} from './portrait-grips.js';
import * as T from '../vendor/three/three.module.min.js';
import {sceneLoader} from './street-loader.js';
import {sceneBuffer,streetBoot} from './street-boot.js?v=roof-2';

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
  return () => {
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

export async function createOperator(){
  const directory = new URL('../models/',import.meta.url);
  const data=await streetBoot?.portrait;
  const bytes=data?.glb || await sceneBuffer(new URL('operator-street.glb.gz?v=scan-4',directory));
  const loader=sceneLoader().setMeshoptDecoder(MeshoptDecoder);
  if(data)loader.register(parser=>preparedAsset(parser,data));
  const file=await loader.parseAsync(bytes,directory.href);
  const root=file.scene;
  const mixer=new T.AnimationMixer(root);
  const action=name=>mixer.clipAction(T.AnimationClip.findByName(file.animations,name)).play();
  const arrival=action('Portrait arrival');
  const idle=action('Portrait listening');
  const attentionTracks = attention.map((angles,index) => {
    const times = [], values = [], rotation = new T.Quaternion(), euler = new T.Euler();
    for (let i=0; i<angles.length; i+=3) {
      const rad = Math.PI/1800;
      // Filter the 12 Hz capture across its loop seam as well as within it.
      const period=angles.length-3;
      const angle=k=>(angles[(k+period-3)%period]+2*angles[k]+angles[(k+3)%period])*rad*.25;
      euler.set(angle(i),angle(i+1),angle(i+2),'ZYX');
      rotation.setFromEuler(euler);
      times.push(i/36); values.push(rotation.x,rotation.y,rotation.z,rotation.w);
    }
    return new T.QuaternionKeyframeTrack('mixamorig'+(index ? 'Head' : 'Neck')+'.quaternion',times,values);
  });
  const listening = mixer.clipAction(new T.AnimationClip('Listening gaze',-1,attentionTracks,T.AdditiveAnimationBlendMode)).play();
  // A quiet inhale lifts the chest. The neck counters the pitch to keep the
  // eyeline steady. Use additive tracks so there is no cumulative bone drift.
  const breath = mixer.clipAction(new T.AnimationClip('Breathing',-1,
    [['Spine1',-.014],['Spine2',-.009],['Neck',.017]].map(([joint,pitch])=>{
      const times=[],values=[];
      for(let i=0;i<=48;i++){
        const phase=i*Math.PI/24;
        const half=pitch*(.5-.5*Math.cos(phase+.22*Math.sin(phase)))*.5;
        times.push(i*.1);values.push(Math.sin(half),0,0,Math.cos(half));
      }
      return new T.QuaternionKeyframeTrack('mixamorig'+joint+'.quaternion',times,values);
    }),T.AdditiveAnimationBlendMode)).play();
  const disciplines=['cinema','edit','model','mocap','live'];
  let entrance=arrival,discipline=false,selectedSkill='';
  arrival.setEffectiveWeight(0);
  const eyeLight={value:1},hairSway={value:new T.Vector3()},faces=[];
  const joints=[],expressions=[];
  let skin;
  root.updateMatrixWorld(true);
  const bindOf=name=>root.getObjectByName('mixamorig'+name).matrixWorld.clone();
  const shoeBind={Left:bindOf('LeftFoot'),Right:bindOf('RightFoot')};
  root.traverse(node=>{
    if(node.isBone)joints.push({node,p:new T.Vector3(),q:new T.Quaternion(),
      rawPosition:node.position.clone(),rawRotation:node.quaternion.clone()});
    if(!node.isSkinnedMesh)return;
    const name=node.material.name;
    node.frustumCulled=false;
    if(!node.material.transparent && name!=='Eyewear | clear coated optical glass'){
      node.boundingSphere=node.geometry.boundingSphere?.clone() || null;
    }
    if(name.startsWith('Wardrobe | black cotton tee'))dressOperator(node);
    if(/^(Face|Skin|Neck) \|/.test(name)){
      lightSkin(node.material,eyeLight);
      if(name==='Skin | frontal detail')skin=node;
    }
    if(node.morphTargetInfluences) {
      expressions.push({node,previous:[...node.morphTargetInfluences],raw:[...node.morphTargetInfluences]});
      const update=liveFace(node);
      if(update)faces.push(update);
    }
    if(name.startsWith('Hair |'))groom(node,hairSway);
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
  const fitFingers=fingerPoses(root,skin.skeleton);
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
  function reachJointChain(upperJoint,lowerJoint,tip,goal,pole){
    upperJoint.getWorldPosition(hipPos);lowerJoint.getWorldPosition(kneePos);tip.getWorldPosition(anklePos);
    const upper=hipPos.distanceTo(kneePos),lower=kneePos.distanceTo(anklePos);
    axis.copy(goal).sub(hipPos);
    const reach=T.MathUtils.clamp(axis.length(),Math.abs(upper-lower)+.000001,upper+lower-.000001);
    axis.normalize();if(pole)bend.copy(pole);else bend.copy(kneePos).sub(hipPos);
    bend.addScaledVector(axis,-bend.dot(axis)).normalize();
    const along=(upper*upper-lower*lower+reach*reach)/(2*reach);
    kneeTarget.copy(hipPos).addScaledVector(axis,along).addScaledVector(bend,Math.sqrt(Math.max(0,upper*upper-along*along)));
    aimJoint(upperJoint,lowerJoint,kneeTarget);aimJoint(lowerJoint,tip,goal);
  }
  function plantFeet(blending){
    for(const {thigh,shin,foot,anchor,rotation} of plants){
      root.localToWorld(target.copy(anchor));
      // Sparse clip keys can let an ankle slide between two planted samples.
      if(!blending && foot.getWorldPosition(anklePos).distanceToSquared(target)<1e-8)continue;
      reachJointChain(thigh,shin,foot,target);
      const facing=root.getWorldQuaternion(world).multiply(rotation);
      foot.quaternion.copy(shin.getWorldQuaternion(parentRotation).invert().multiply(facing));
    }
  }
  const forearm=root.getObjectByName('mixamorigRightForeArm'),hand=root.getObjectByName('mixamorigRightHand');
  const headBone=root.getObjectByName('mixamorigHead'),handTarget=new T.Vector3(),anchor=new T.Vector3();
  const editScreen=root.getObjectByName('Grip_edit'),indexTip=root.getObjectByName('mixamorigRightHandIndex3');
  const upperArm=root.getObjectByName('mixamorigRightArm');
  function tapScreen(weight){
    // The pad sits about 2 mm beyond this point on the distal bone. Let
    // the finger lift freely on the return stroke, only solving near contact.
    indexTip.localToWorld(anchor.set(0,.028,0));
    editScreen.worldToLocal(anchor);
    const depth=weight*.003*(1-T.MathUtils.smoothstep(anchor.z,.014,.024));
    if(!depth)return;
    clearance.set(0,0,-depth).applyQuaternion(editScreen.getWorldQuaternion(world));
    shiftHand(upperArm,forearm,hand,clearance);
  }
  function aimGrip(weight){
    if(weight && selectedSkill==='edit')return tapScreen(weight);
    if(!weight || (selectedSkill!=='live' && selectedSkill!=='mocap'))return;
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
  const handRotation=new T.Quaternion(),supportPoint=new T.Vector3();
  const knuckle=root.getObjectByName('mixamorigRightHandMiddle1');
  const chest=root.getObjectByName('mixamorigSpine2'),clearance=new T.Vector3();
  function shiftHand(arm,elbow,wrist,offset){
    wrist.getWorldPosition(target).add(offset);
    wrist.getWorldQuaternion(handRotation);
    reachJointChain(arm,elbow,wrist,target);
    wrist.quaternion.copy(elbow.getWorldQuaternion(parentRotation).invert().multiply(handRotation));
  }
  // Swivel around the shoulder-wrist axis. The wrist stays on its recorded
  // path, and the original hand orientation is independent of elbow roll.
  const shoulderPos=new T.Vector3(),elbowPos=new T.Vector3(),fore=new T.Vector3(),palmAxis=new T.Vector3();
  function easeWrist(arm,elbow,wrist,middle,swivel,tilt,weight){
    elbow.getWorldPosition(elbowPos);wrist.getWorldPosition(handTarget);
    fore.subVectors(handTarget,elbowPos).normalize();
    middle.getWorldPosition(palmAxis).sub(handTarget).normalize();
    const strain=T.MathUtils.smoothstep(fore.angleTo(palmAxis),1.02,1.86)*weight;
    if(!strain)return;
    arm.getWorldPosition(shoulderPos);wrist.getWorldQuaternion(handRotation);
    axis.subVectors(handTarget,shoulderPos).normalize();
    elbowPos.sub(shoulderPos).applyAxisAngle(axis,swivel*strain).add(shoulderPos);
    aimJoint(arm,elbow,elbowPos);aimJoint(elbow,wrist,handTarget);
    if(tilt){
      fore.subVectors(handTarget,elbowPos).normalize();
      axis.crossVectors(palmAxis,fore).normalize();
      handRotation.premultiply(turn.setFromAxisAngle(axis,tilt*strain));
    }
    wrist.quaternion.copy(elbow.getWorldQuaternion(parentRotation).invert().multiply(handRotation));
  }
  const shutter=root.getObjectByName('Grip_cinema');
  // The camera's optical axis is +X in its grip space. Test the two rims,
  // bridge and nose against the back of the camera, then follow with the
  // support hand in supportLens so neither grip slides along the barrel.
  const facePoints=[[-.055,.062,.13],[.055,.062,.13],[0,.048,.138],[0,.019,.137]];
  function clearViewfinder(weight){
    let nearest=-Infinity;
    for(const point of facePoints){
      headBone.localToWorld(anchor.fromArray(point));
      nearest=Math.max(nearest,shutter.worldToLocal(anchor).x);
    }
    const push=Math.max(0,nearest+.041)*weight;
    if(!push)return;
    clearance.set(push,0,0).applyQuaternion(shutter.getWorldQuaternion(world));
    shiftHand(upperArm,forearm,hand,clearance);
  }
  function balanceArms(weight){
    if(!weight)return;
    if(selectedSkill==='cinema'){
      easeWrist(upperArm,forearm,hand,knuckle,-.57,.39,weight);
      clearViewfinder(weight);
    }
    if(selectedSkill==='live'){
      const raised=T.MathUtils.smoothstep(hand.getWorldPosition(handTarget).y-headBone.getWorldPosition(anchor).y,-.32,-.04);
      shiftHand(upperArm,forearm,hand,clearance.set(-.028,-.068,-.025).multiplyScalar(raised*weight));
      easeWrist(upperArm,forearm,hand,knuckle,.63,.45,weight);
    }
    if(selectedSkill==='model'){
      // The source gesture leans into the drawing hand. Move both targets
      // together in actor space so the nib never slides away from the slate.
      root.worldToLocal(chest.getWorldPosition(anchor));
      root.worldToLocal(hand.getWorldPosition(handTarget));
      const push=T.MathUtils.clamp(.266+anchor.z-handTarget.z,.08,.18);
      clearance.set(0,0,push*weight).applyQuaternion(root.getWorldQuaternion(world));
      shiftHand(upperArm,forearm,hand,clearance);
      shiftHand(supportArm,supportElbow,supportHand,clearance);
    }
    if(selectedSkill==='model'||selectedSkill==='edit')
      easeWrist(supportArm,supportElbow,supportHand,palm,.82,0,weight);
  }
  let lensSupport;
  function supportLens(weight){
    if(!weight || selectedSkill!=='cinema')return;
    lensSupport??=root.getObjectByName('Lens_support');
    if(!lensSupport)return;
    // This contact point follows the barrel through the photographer's full performance.
    lensSupport.getWorldPosition(supportPoint);
    palm.getWorldPosition(before);
    supportHand.getWorldPosition(anklePos);
    target.copy(supportPoint).sub(before).multiplyScalar(weight).add(anklePos);
    supportHand.getWorldQuaternion(handRotation);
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
  // Capture a level reference pose once, before any procedural corrections.
  for(const clip of [breath,listening,idle])clip.setEffectiveWeight(0);
  arrival.setEffectiveWeight(1);mixer.update(0);
  for(const joint of joints){
    joint.restQ=joint.node.quaternion.clone();
    joint.restP=joint.node.position.clone();
    joint.rawRotation.copy(joint.restQ);
    joint.rawPosition.copy(joint.restP);
  }
  const hips=root.getObjectByName('mixamorigHips');
  const eyes=['LeftEye','RightEye'].map(name=>root.getObjectByName(name));
  const neck=root.getObjectByName('mixamorigNeck');
  const pole=new T.Vector3(),gaze=new T.Quaternion(),euler=new T.Euler();
  // Offsets ride on the current mixer sample. A second tap starts at the
  // current offset, so interruptions do not snap the head or wrist back.
  //                          duration, pitch, yaw, roll, torso, arm lift, smile
  const cues={
    story:    [1.58, .21, .31, -.07, .08, 0, .16],
    missions: [1.88, .04, .52, -.04, .24, .46, .04],
    project:  [1.32, .15, .32, .06, .15, 0, .05],
    skills:   [1.95,-.24, .42, .09, .18, 0, .08],
    contact:  [2.48,-.04,-.43, .07,-.15, 1, .24],
    settings: [1.52, .19, .13, .17, .04, 0, 0],
    news:     [1.68,-.12, .56,-.04, .17, 0, .09],
    previous: [1.12,-.05,-.43, .04,-.10, 0, 0],
    next:     [1.12,-.05, .50,-.04, .13, 0, 0],
    branch:   [1.13, .09,-.26, .08,-.05, 0, .05],
    node:     [ .86, .17, .12,-.04, .04, 0, .04],
    portrait: [1.68,-.07, .13,-.10, .04, 0, .23],
    wide:     [1.63,-.18,-.34, .03,-.17, 0, .05],
    lobby:    [1.25, .08, .12, .02, .02, 0, .06]
  };
  const offsets=new Float32Array(7),from=new Float32Array(7);
  let cue,started,lastCue;
  function react(seconds,key,still){
    if(still || discipline){cue=null;lastCue=key;offsets.fill(0);return;}
    if(key!==lastCue){
      lastCue=key;
      cue=cues[key?.split(':')[0]];
      started=seconds;
      from.set(offsets);
    }
    if(!cue)return;
    const t=(seconds-started)/cue[0];
    if(t>=1){cue=null;offsets.fill(0);return;}
    for(let i=0;i<6;i++){
      const delay=i===4 ? .06 : i===3 ? .035 : 0;
      const enter=T.MathUtils.smootherstep(t,delay,.28+delay);
      const leave=1-T.MathUtils.smootherstep(t,.61+delay,1);
      offsets[i]=T.MathUtils.lerp(from[i],cue[i+1],enter)*leave;
    }
    offsets[6]=from[6]*(1-T.MathUtils.smoothstep(t,0,.24));
    if(cue===cues.story)offsets[0]*=Math.cos((t-.27)*8.3);
    if(cue===cues.contact)offsets[6]+=.22*Math.sin((t-.32)*29)*T.MathUtils.smoothstep(t,.29,.4)*(1-T.MathUtils.smoothstep(t,.61,.72));
  }
  function atEase(seconds,still){
    // Keep the capture's secondary motion without the broad presentation gestures.
    const wave=still?0:Math.sin(seconds*1.23);
    const settle=still?0:Math.sin(seconds*.71);
    for(const {node,restP,restQ} of joints){
      const strength=node===hips ? .19 : node===headBone ? .28 : node.name.includes('RightHand') ? .06 : node===supportArm ? .12 : .22;
      node.position.lerp(restP,1-strength);
      node.quaternion.slerp(restQ,1-strength);
    }
    hips.position.y+=.013;
    hips.position.x-=.013+.005*settle;
    hips.rotateY(.15+.026*settle);
    chest.rotateX(-.11);
    neck.rotateX(-.058);
    chest.rotateY(.115+.025*wave+offsets[3]);
    chest.rotateZ(-.067);
    supportArm.rotateX(.105+.084*wave);
    supportArm.rotateZ(.011+.026*settle);
    headBone.getWorldQuaternion(world);
    gaze.setFromEuler(euler.set(.149+.022*wave+offsets[0],-.183+.078*settle+offsets[1],-.044+.026*wave+offsets[2],'YXZ'));
    gaze.premultiply(root.getWorldQuaternion(turn)).slerp(world,.24);
    headBone.quaternion.copy(headBone.parent.getWorldQuaternion(parentRotation).invert().multiply(gaze));
    // Arc forward before lifting. Keep the elbow outside the rib cage.
    const lift=offsets[4], roll=offsets[6], arc=Math.sin(Math.PI*lift);
    root.localToWorld(handTarget.set(-.255+.008*wave-.127*lift-.045*arc-.09*roll,
      .853+.004*wave+.605*lift,.173+.011*settle+.135*lift+.19*arc));
    pole.set(-.35-.5*arc,-1.4*lift,-1).applyQuaternion(root.getWorldQuaternion(world));
    reachJointChain(upperArm,forearm,hand,handTarget,pole);
    const angle=3.09*lift;
    root.localToWorld(handTarget.set(-.224+.008*wave-.195*lift-.06*arc-.26*roll,
      .853+.605*lift-.12*Math.cos(angle),.19+.012*settle+.135*lift+.19*arc+.12*Math.sin(angle)));
    aimJoint(hand,knuckle,handTarget);
    if(lift>.55){
      // Roll the palm towards the visitor once the forearm clears the chest.
      knuckle.getWorldPosition(axis).sub(hand.getWorldPosition(pivot)).normalize();
      turn.setFromAxisAngle(axis,-1.12*T.MathUtils.smoothstep(lift,.55,1)).multiply(hand.getWorldQuaternion(world));
      hand.quaternion.copy(forearm.getWorldQuaternion(parentRotation).invert().multiply(turn));
    }
    // Short changes in fixation, with longer holds and no drift during blinks.
    const blink=skin.morphTargetInfluences[skin.morphTargetDictionary.eyeBlinkLeft];
    const t=seconds%7.6;
    const shift=(start,end)=>T.MathUtils.smoothstep(t,start,start+.09)-T.MathUtils.smoothstep(t,end,end+.12);
    const x=still?0:.049*shift(1.16,1.72)-.064*shift(4.14,5.05)+.021*shift(5.64,6.81);
    const y=still?0:.028*shift(4.18,5.19)-.013*shift(1.2,1.73);
    const open=1-T.MathUtils.smoothstep(blink,.1,.72);
    for(const eye of eyes)eye.rotation.set((y-.011)*open,(x+.032+.16*offsets[1])*open,0);
  }
  // Use the head's change in orientation to give the ends of the hair a
  // short, bounded follow-through. Reset when changing tabs or seeking.
  const lastHead=new T.Quaternion(),delta=new T.Quaternion();
  let lastTime;
  function followHead(seconds,still){
    const dt=seconds-lastTime;
    lastTime=seconds;
    headBone.getWorldQuaternion(world);
    delta.copy(lastHead).invert().multiply(world);
    lastHead.copy(world);
    const swing=hairSway.value;
    if(still || !Number.isFinite(dt) || dt<0 || dt>.25)swing.set(0,0,0);
    else if(dt>0){
      swing.multiplyScalar(Math.exp(-dt*10));
      swing.x=T.MathUtils.clamp(swing.x-.028*(delta.y+delta.z),-.004,.004);
      swing.z=T.MathUtils.clamp(swing.z+.025*delta.x,-.003,.003);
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
  function pose(seconds,elapsed,still,reaction){
    react(seconds,reaction,still);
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
    breath.time=seconds%breath.getClip().duration;
    breath.setEffectiveWeight(still ? 0 : idleWeight);
    // AnimationMixer skips properties whose sampled values haven't changed.
    // Restore its unmodified sample before stepping, otherwise a crossfade or
    // IK correction can become the next clip's constant finger or hip track.
    for(const {node,rawPosition,rawRotation} of joints){
      node.position.copy(rawPosition);node.quaternion.copy(rawRotation);
    }
    for(const {node,raw} of expressions){
      for(let i=0;i<raw.length;i++)node.morphTargetInfluences[i]=raw[i];
    }
    mixer.update(0);
    for(const {node,rawPosition,rawRotation} of joints){
      rawPosition.copy(node.position);rawRotation.copy(node.quaternion);
    }
    for(const {node,raw} of expressions){
      for(let i=0;i<raw.length;i++)raw[i]=node.morphTargetInfluences[i];
    }
    if(discipline)fitFingers(selectedSkill);
    else {
      atEase(seconds,still);
      // Keep the captured blink and gaze. A relaxed mouth keeps the idle
      // expression from locking into the neutral expression of the scan.
      const smile=still ? .235 : .225+.064*Math.sin(seconds*.66)+offsets[5];
      for(const {node} of expressions){
        const w=node.morphTargetInfluences,d=node.morphTargetDictionary;
        w[d.mouthSmileLeft]+=smile;
        w[d.mouthSmileRight]+=smile*.8;
        w[d.cheekSquintLeft]+=smile*.31;
        w[d.cheekSquintRight]+=smile*.29;
      }
    }
    // A second selection can interrupt any frame of the preceding clip.
    const blendTime=.40;
    if(playing && elapsed<blendTime){
      const previous=1-T.MathUtils.smoothstep(elapsed,0,blendTime);
      for(const {node,p,q} of joints){node.position.lerp(p,previous);node.quaternion.slerp(q,previous);}
      for(const face of expressions)face.node.morphTargetInfluences.forEach((v,i,arr)=>{
        arr[i]=T.MathUtils.lerp(v,face.previous[i],previous);
      });
    }
    const gripWeight=playing ? T.MathUtils.smoothstep(elapsed,0,blendTime) : 1;
    aimGrip(gripWeight);balanceArms(gripWeight);supportLens(gripWeight);
    const blink=skin.morphTargetInfluences[skin.morphTargetDictionary.eyeBlinkLeft];
    eyeLight.value=1-T.MathUtils.smoothstep(blink,.10,.62);
    for(const update of faces)update();
    followHead(seconds,still);
    plantFeet(playing && elapsed<blendTime);
  }
  pose(0,Infinity,true);
  for(const side of ['Left','Right']){
    const bone=suffix=>root.getObjectByName('mixamorig'+side+suffix);
    const foot=bone('Foot');
    // The scanned soles reach 16.35 mm below the bind-pose origin.
    // Capture depth from the stance, independent of breathing or hip roll.
    const sideSign=side==='Left' ? 1 : -1;
    const sole=shoeBind[side];
    const anchor=root.worldToLocal(foot.getWorldPosition(new T.Vector3()));
    anchor.x=sideSign*.13;
    anchor.y=sole.elements[13]+.01635;
    const rotation=new T.Quaternion().setFromRotationMatrix(sole);
    rotation.premultiply(turn.setFromAxisAngle(axis.set(0,1,0),sideSign*.14));
    plants.push({thigh:bone('UpLeg'),shin:bone('Leg'),foot,anchor,rotation});
  }
  plantFeet(true);
  begin();
  return {root,begin,pose,parser:file.parser,get duration(){return entrance.getClip().duration;},head:root.getObjectByName('mixamorigHead'),wrist:root.getObjectByName('mixamorigRightHand'),hips:root.getObjectByName('mixamorigHips')};
}
