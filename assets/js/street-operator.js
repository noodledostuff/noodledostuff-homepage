import * as T from '../vendor/three/three.module.min.js';
import {createOperator} from './operator.js?v=opening-13';
import {studioGear,studioLights,loadStudioEquipment,disciplines} from './studio-gear.js?v=studio-3';
import {cameraShot, lobbyAngle, lobbyDuration} from './shots.js';

const streetViews = {
  missions:[1.14,3.45,-.48,.69,46], story:[1.32,2.24,.32,.03,40],
  contact:[1.18,2.76,-.72,.08,46], archive:[1,3.35,-1.72,.54,48],
  news:[1.10,3.02,1.05,.19,51], settings:[1.08,2.72,.1,.04,53]
};

export async function streetOperator(stage, world, compact = false, scene = new T.Scene(), equipmentReady) {
  const operator = await createOperator();
  const mark = new T.Group();
  // On the near side of the Main street crossing, with the avenue behind the performer.
  mark.position.set(191.72, -.100, -5.5);
  scene.add(mark);
  mark.add(operator.root);
  const spill = new T.Group();
  spill.position.copy(mark.position);world?.add(spill);
  const streetLights = world ? spill : mark;
  const rigs = studioLights(mark, streetLights);
  const kit=studioGear(mark,mark,operator.root,streetLights,rigs);
  const ready=new Set(),loading=new Set();
  operator.root.traverse(node=>{if(node.name.startsWith('Kit_'))node.visible=false;});
  function loadGear(key){
    if(!disciplines.includes(key) || ready.has(key) || loading.has(key))return;
    loading.add(key);
    loadStudioEquipment(key).then(model=>{
      kit.mount(key,model);ready.add(key);
      if(stage.dataset.skill===key)stage.dispatchEvent(new Event('posechange'));
    }).catch(error=>console.warn('Studio equipment unavailable',error))
      .finally(()=>loading.delete(key));
  }
  scene.add(new T.HemisphereLight(0xc5d4e9, 0x766a73, .95));
  const key = new T.DirectionalLight(0xffd2ad, 1.65);
  const rim = new T.DirectionalLight(0x79cbff, 2.9);
  key.position.set(-3,3,2); rim.position.set(3,2,-3);
  const fill = new T.DirectionalLight(0xf1ebff, .72);
  fill.position.set(1,1.7,3);
  scene.add(key, rim, fill);

  const shadow = new T.Mesh(new T.PlaneGeometry(.85,.6),new T.ShaderMaterial({
    transparent:true, depthWrite:false,
    vertexShader:'varying vec2 v; void main(){v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 v; void main(){gl_FragColor=vec4(.003,.004,.006,.48*(1.-smoothstep(.05,1.,dot(v,v))));}',
  }));
  shadow.rotation.x=-Math.PI/2; shadow.position.y=.0006; mark.add(shadow);
  const hips = new T.Vector3();
  let skill = '', inspecting = false, time = 0, entry = -Infinity;
  stage.addEventListener('recordchange',() => {
    loadGear(stage.dataset.skill);
  });

  let lastKit='', sampledMotion=false,turnFrom=0,turnTo=0,turnStart=0;
  let revealAt = Infinity, lobbyStart = 0, inLobby = false, idleCycle = -1;
  function pose(seconds, dt, paused) {
    time = seconds;
    const selected = stage.dataset.skill || '', open = stage.dataset.open === 'discipline';
    const lobby = !stage.dataset.open;
    if (lobby && !inLobby) { lobbyStart = time; idleCycle = -1; }
    const cycle = Math.floor((time-lobbyStart)/lobbyDuration);
    if (skill !== selected || (open && !inspecting) || (lobby && cycle !== idleCycle)) {
      operator.begin(selected || open); entry = time; revealAt = paused ? Infinity : time+.65;
      sampledMotion=false;
    }
    if (lobby) idleCycle = cycle;
    if(selected && selected!==skill)loadGear(selected);
    inLobby = lobby; skill = selected; inspecting = open;
    // Face the remote monitor for picture review and present its front across the shoulder.
    const facing=skill==='edit' ? 2.50 : 0;
    if(facing!==turnTo){
      turnFrom=operator.root.rotation.y;turnTo=facing;turnStart=time;
    }
    // A deliberate pause holds the exact pose, including during a grip change.
    // A fresh selection under reduced motion still goes to its posed keyframe.
    if(!paused || !sampledMotion){
      if(paused)turnFrom=turnTo;
      operator.root.rotation.y=T.MathUtils.lerp(turnFrom,turnTo,T.MathUtils.smootherstep(time-turnStart,0,.88));
      operator.pose(time,time-entry,paused,stage.dataset.reaction);
      sampledMotion=!paused;
    }
    kit.show(skill,time,dt,paused,inspecting && stage.dataset.inspection==='technique',stage.dataset.demo);
    const visibleKit=ready.has(skill) ? skill : '';
    if(visibleKit!==lastKit){lastKit=visibleKit;equipmentReady?.(visibleKit);}
    operator.hips.getWorldPosition(hips);
    shadow.position.x=hips.x-mark.position.x; shadow.position.z=hips.z-mark.position.z;
    if (time < revealAt) return false;
    revealAt = Infinity;
    return true;
  }

  const head=new T.Vector3(),right=new T.Vector3(),up=new T.Vector3(),back=new T.Vector3();
  const centre=new T.Vector3(),relative=new T.Vector3(),marks=Array.from({length:32},()=>new T.Vector3());
  const stations={
    cinema:[[-.94,.02,-1.84],[-.94,1.53,-1.84],[.91,.02,-1.12],[.91,1.88,-1.12]],
    edit:[[.02,.68,-1.12],[.69,1.40,-1.12]],
    model:[[-1.16,.44,-1.98],[1.86,1.48,-1.98],[.82,.70,-1.1]],
    mocap:[[-.76,.03,-1.68],[-.76,1.48,-1.68],[.87,.03,-1.34],[.87,1.48,-1.34]],
    live:[[-.43,.76,.17],[1.39,1.14,1.14]]
  };
  function frameSet(key,view,w,h,portrait,frameHeight){
    const details=view==='technique',wide=view==='equipment',desk=wide && key==='live';
    const azimuth={cinema:details ? -.86 : wide ? -.34 : .19,edit:details ? -1.15 : wide ? -.90 : -1.48,model:wide ? -.28 : .18,mocap:wide ? .64 : details ? .16 : .03,live:details ? -1.43 : wide ? 2.95 : 2.16}[key];
    const pitch=details && key==='mocap' ? .56 : details && key==='edit' ? .54 : key==='live' ? (wide ? .63 : details ? .42 : .26) : key==='edit' ? .25 : wide && key==='mocap' ? .34 : wide ? .13 : details ? .18 : .07;
    const fov=portrait ? 50 : 39, angle=azimuth+(wide ? .08 : 0);
    back.set(Math.sin(angle)*Math.cos(pitch),Math.sin(pitch),Math.cos(angle)*Math.cos(pitch));
    right.set(Math.cos(angle),0,-Math.sin(angle));up.crossVectors(back,right);
    operator.head.getWorldPosition(head).sub(mark.position);
    let count=0;
    const point=(x,y,z)=>marks[count++].set(x,y,z);
    const insert=details && key==='edit';
    if(key==='edit' && kit.items.edit){
      // Both display faces move relative to the camera as the operator checks the tablet.
      for(const {root,points} of kit.items.edit){
        root.updateWorldMatrix(true,false);
        for(const corner of points)marks[count++].copy(corner).applyMatrix4(root.matrixWorld).sub(mark.position);
      }
      if(insert)point(head.x,head.y+.14,head.z);
      if(!insert && !wide){
        // Leave room for the face, both shoulders and the tablet through the listening pose.
        for(const side of [-.27,.27]){
          marks[count++].copy(head).addScaledVector(right,side).y+=.18;
          marks[count++].copy(head).addScaledVector(right,side).y-=.52;
        }
        point(hips.x-mark.position.x,.86,hips.z-mark.position.z);
      }
    }else if(details && key==='cinema'){
      // The camera sees the warm diffuser and the shoulder it lights in one shot.
      point(.70,1.54,-1.29);point(1.11,1.88,-.95);
      for(const side of [-.27,.27]){
        marks[count++].copy(head).addScaledVector(right,side).y+=.19;
        marks[count++].copy(head).addScaledVector(right,side).y-=.49;
      }
    }else if(details && key==='live' && kit.items.live){
      // Fit the operator, radio and working section of the console together.
      for(const side of [-.31,.31]){
        marks[count++].copy(head).addScaledVector(right,side).y+=.23;
        marks[count++].copy(head).addScaledVector(right,side).y-=.56;
      }
      for(let i=0;i<2;i++){
        const {root,points}=kit.items.live[i];
        root.updateWorldMatrix(true,false);
        const middle=(points[0].x+points[points.length-1].x)/2;
        for(const corner of points){
          relative.copy(corner);
          if(i===1)relative.x=middle+(relative.x-middle)*.42;
          marks[count++].copy(relative).applyMatrix4(root.matrixWorld).sub(mark.position);
        }
      }
    }else if(wide && key!=='model' && kit.bounds[key]){
      // The wand and radio move with the hand. Fit the mounted equipment after the pose is applied.
      for(const {root,points} of kit.bounds[key]){
        root.updateWorldMatrix(true,false);
        for(const corner of points)marks[count++].copy(corner).applyMatrix4(root.matrixWorld).sub(mark.position);
      }
      point(head.x,head.y+.12,head.z);
    }else if(key==='model' && portrait && !wide){
      for(const side of [-.31,.31]){
        marks[count++].copy(head).addScaledVector(right,side).y+=.21;
        point(hips.x-mark.position.x+side,0,hips.z-mark.position.z);
      }
      point(.68,.69,-1.1);point(.97,.90,-1.1);
    }else if(wide && key==='model'){
      const grip=operator.root.getObjectByName('Grip_model_slate');
      grip.getWorldPosition(relative).sub(mark.position);
      point(relative.x-.13,relative.y-.08,relative.z);point(relative.x+.13,relative.y+.10,relative.z);
      point(head.x,head.y+.24,head.z);
      point(.64,.65,-1.10);point(1.00,.88,-1.10);
    }else if(desk){
      for(const x of (portrait ? [-.15,1.14] : [-.44,1.40]))for(const z of [.24,1.12]){point(x,.78,z);point(x,1.14,z);}
    }else{
      point(head.x-.17,head.y+.20,head.z);point(head.x+.17,head.y+.20,head.z);
      const hipX=hips.x-mark.position.x,hipZ=hips.z-mark.position.z;
      const close=details || (wide && key==='model');
      if(!close || key==='cinema'){const base=wide || key==='cinema' ? 0 : .26;point(hipX-.22,base,hipZ);point(hipX+.22,base,hipZ);}
      const held=operator.root.getObjectByName(key==='model'?'Grip_model_slate':'Grip_'+key);
      if(close && held){
        held.getWorldPosition(relative).sub(mark.position);
        const spread=key==='edit' || key==='model' ? .17 : .10;
        point(relative.x-spread,relative.y-.12,relative.z);point(relative.x+spread,relative.y+.16,relative.z);
      }
      for(const [x,y,z] of stations[key]){
        if(close && y<.5)continue;
        point(x-.14,y,z);point(x+.14,y,z);
      }
    }
    centre.set(0,0,0);
    let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity,minZ=Infinity,maxZ=-Infinity;
    for(let i=0;i<count;i++){
      const p=marks[i],x=p.dot(right),y=p.dot(up),z=p.dot(back);
      minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);minZ=Math.min(minZ,z);maxZ=Math.max(maxZ,z);
    }
    centre.addScaledVector(right,(minX+maxX)/2).addScaledVector(up,(minY+maxY)/2).addScaledVector(back,(minZ+maxZ)/2);
    const tan=Math.tan(fov*Math.PI/360),halfHeight=portrait ? frameHeight : .80;
    const halfWidth=details && key==='cinema' ? (portrait ? .74 : .40) : portrait ? .86 : .48;
    let radius=insert || (wide && (key==='model' || key==='edit')) ? .68 : desk ? .8 : 1.45;
    for(let i=0;i<count;i++){
      relative.copy(marks[i]).sub(centre);
      radius=Math.max(radius,relative.dot(back)+Math.max(Math.abs(relative.dot(right))/(tan*w/h*halfWidth),Math.abs(relative.dot(up))/(tan*halfHeight)));
    }
    return [centre.y,radius+.09,angle,pitch,fov,centre.x,centre.z];
  }

  function reviewStation(w,h,frameHeight){
    const screens=kit.items.edit;
    if(!screens)return;
    // Use the operator's eyeline so the shoulders cannot hide the tablet.
    operator.head.getWorldPosition(head).sub(mark.position);
    // Put the lens just in front of the moving head, along the sightline to the tablet.
    // The operator turns relative to the street while the tablet follows the wrist.
    const tablet=screens[1];
    tablet.root.updateWorldMatrix(true,false);
    centre.set(0,0,0);
    for(const corner of tablet.points)centre.add(corner);
    centre.multiplyScalar(1/tablet.points.length).applyMatrix4(tablet.root.matrixWorld).sub(mark.position);
    relative.subVectors(centre,head).setY(0).normalize();
    head.addScaledVector(relative,.16);
    head.y+=.12;
    let count=0;
    back.set(0,0,0);
    for(const {root,points} of screens){
      root.updateWorldMatrix(true,false);
      for(const corner of points){
        const ray=marks[count++].copy(corner).applyMatrix4(root.matrixWorld).sub(mark.position).sub(head);
        back.sub(relative.copy(ray).normalize());
      }
    }
    if(!count)return;
    back.normalize();
    const angle=Math.atan2(back.x,back.z),pitch=Math.asin(back.y);
    right.set(Math.cos(angle),0,-Math.sin(angle));up.crossVectors(back,right);
    const portrait=h>w,aspect=w/h;
    let tan=.30;
    for(let i=0;i<count;i++){
      const ray=marks[i],depth=-ray.dot(back);
      if(depth<=.08)return;
      tan=Math.max(tan,Math.abs(ray.dot(right))/(depth*aspect*(portrait ? .86 : .46)),
        Math.abs(ray.dot(up))/(depth*(portrait ? frameHeight : .74)));
    }
    centre.copy(head).addScaledVector(back,-.55);
    return [centre.y,.55,angle,pitch,Math.atan(tan)*360/Math.PI,centre.x,centre.z];
  }

  function frameItem(key,index,w,h){
    const item=kit.items[key]?.[index];
    if(!item?.points.length)return;
    item.root.updateWorldMatrix(true,false);
    centre.set(0,0,0);
    for(const [i,corner] of item.points.entries()){
      marks[i].copy(corner).applyMatrix4(item.root.matrixWorld).sub(mark.position);
      centre.add(marks[i]);
    }
    centre.multiplyScalar(1/item.points.length);
    const portrait=h>w,reading=(key==='edit' && index===1) || (key==='model' && index===1);
    let angle={cinema:index ? -.34 : -.40,edit:index ? -.65 : -.90,model:index===0 ? 1.02 : .25,mocap:index ? .45 : .18,live:index ? 3.02 : .04}[key];
    const faders=key==='live' && index===1;
    const channelStrip=portrait && faders;
    if(channelStrip){
      angle=2.60;
      centre.z+=.045;
    }
    let pitch=key==='live' && index===2 ? .65 : key==='live' && index===1 ? .88 : key==='model' && index===2 ? .35 : .14;
    let eyeDistance=Infinity;
    if(key==='live' && index===0){
      // Follow the front of the handheld radio as the wrist turns.
      back.set(-.18,.08,-1).transformDirection(item.root.matrixWorld);
      angle=Math.atan2(back.x,back.z);pitch=Math.asin(T.MathUtils.clamp(back.y,-1,1));
    }else if(reading){
      operator.head.getWorldPosition(head).sub(mark.position);
      back.subVectors(head,centre);eyeDistance=Math.max(.16,back.length()*.78);back.normalize();
      // Look across the working hand instead of directly down the pen shaft.
      if(key==='model')back.set(-.52,.24,1).transformDirection(item.root.matrixWorld);
      angle=Math.atan2(back.x,back.z);pitch=Math.asin(T.MathUtils.clamp(back.y,-1,1));
    }else back.set(Math.sin(angle)*Math.cos(pitch),Math.sin(pitch),Math.cos(angle)*Math.cos(pitch));
    right.set(Math.cos(angle),0,-Math.sin(angle));up.crossVectors(back,right);
    let fov=portrait ? 54 : 43;
    const aspect=w/h,fitX=portrait ? .84 : .46,fitY=portrait ? .56 : .73,tan=Math.tan(fov*Math.PI/360);
    let count=item.points.length;
    if(key==='mocap' && index===0 && !portrait){
      // Keep the performer's face beside the handheld wand in the uncovered part of the image.
      operator.head.getWorldPosition(head).sub(mark.position);
      head.y+=.08;
      centre.lerp(head,.5);
      for(const x of [-.13,.13])for(const y of [-.14,.18]){
        marks[count++].copy(head).addScaledVector(right,x).addScaledVector(up,y);
      }
    }
    let radius=.21,requiredTan=0;
    for(let i=0;i<count;i++){
      relative.copy(marks[i]).sub(centre);
      if(faders)relative.x*=portrait ? 1/3 : .58;
      const z=relative.dot(back),extent=Math.max(Math.abs(relative.dot(right))/(aspect*fitX),Math.abs(relative.dot(up))/fitY);
      radius=Math.max(radius,z+extent/tan);
      if(reading)requiredTan=Math.max(requiredTan,extent/Math.max(.08,eyeDistance-z));
    }
    if(reading && radius>eyeDistance){
      radius=eyeDistance;fov=Math.max(fov,Math.min(84,Math.atan(requiredTan)*360/Math.PI));
    }
    return [centre.y,radius+.015,angle,pitch,fov,centre.x,centre.z];
  }

  // A transition starts at the currently displayed orbit, including an interrupted move.
  let displayed, start, framingKey, startedAt, sampledAt, velocity, incoming, orbitShot;
  const moveDuration=1.45;
  const delta=(a,b,i)=>i===2 ? Math.atan2(Math.sin(a-b),Math.cos(a-b)) : a-b;
  function framing(camera, w, h, paused, openingGeometry=false) {
    const panel = openingGeometry ? null : stage.dataset.open, view = stage.dataset.inspection || 'work';
    const portrait = h > w;
    const fitPanel=portrait && panel==='discipline' && ((view==='technique' && ['cinema','edit','model','live'].includes(skill)) || (view==='work' && (skill==='model' || skill==='edit')));
    const header=Number(stage.dataset.shotTop),record=Number(stage.dataset.shotBottom);
    const measured=fitPanel && record>header && record<=h;
    const frameHeight=measured ? Math.min(.72,Math.max(.2,(record-header-40)/h)) : .59;
    const inspectX=skill==='model' && view==='equipment' ? .48 : skill==='cinema' && view==='technique' ? .40 : .44;
    const fraction=portrait ? (panel ? .5 : .535) : inspecting ? inspectX : stage.hasAttribute('data-tree') ? .33 : panel ? .37 : .46;
    const cameraMode = stage.dataset.camera || 'auto';
    let shot, aimX = 0, aimZ = 0;
    if (!panel){
      const elapsed=paused && !sampledMotion ? 0 : time-lobbyStart;
      // If the rest of the street is in flight, drift within the covered opening orbit.
      const phase=openingGeometry && elapsed>2.75 ? 2.75+2.75*Math.sin((elapsed-2.75)/2.75) : elapsed;
      if (openingGeometry || cameraMode==='auto') shot=lobbyAngle(phase);
      else if(cameraMode==='wide') shot=[1.01,2.68,-.06,.015,55];
      else shot=[1.47,1.52,.26,.04,34];
      // The controls occupy the lower part of the phone. Keep the eyes above the name.
      if(portrait){
        const [height,radius,yaw,pitch,fov]=shot;
        const span=cameraMode==='portrait' ? .22 : .33;
        shot=[height,Math.max(radius,span/(w/h*Math.tan(fov*Math.PI/360))),yaw,pitch,fov];
      }
    }
    else if (panel === 'skills') {
      shot = [1.05,2.84,-.42,.16,54];
    } else if (portrait && panel==='missions') {
      // Leave the face in the strip above the project sheet.
      shot = [1.19,2.58,-.22,.05,49];
    } else if (inspecting && stations[skill]) {
      const [height,distance,angle] = cameraShot('turn',paused ? 0 : time,skill,view);
      const kit = view === 'equipment', detail = view === 'technique';
      if(kit || !detail || ['edit','mocap','cinema'].includes(skill) || (skill==='live' && (portrait || stage.dataset.demo==='go'))){
        const recall=skill==='live' && detail && stage.dataset.demo==='go';
        const item=recall ? 2 : kit ? Number(stage.dataset.equipmentItem) : NaN;
        const focused=Number.isFinite(item) && frameItem(skill,item,w,h);
        const fitted=focused || (skill==='edit' && detail && reviewStation(w,h,measured ? frameHeight : .55)) || frameSet(skill,view,w,h,portrait,frameHeight);shot=fitted.slice(0,5);aimX=fitted[5];aimZ=fitted[6];
      }else if(detail && skill==='model'){
        aimX=.82;aimZ=-1.22;
        const angle=stage.dataset.demo==='right' ? .66 : -.13;
        shot=[.86,portrait ? 2.16 : 1.92,angle,.14,42];
      }else if(detail && skill==='live'){
        shot=[1.30,portrait ? 2.82 : 2.28,-.92,.33,35];
      }else shot=[height,distance+(portrait ? (skill==='cinema' ? .90 : .5) : 0),angle,detail ? .06 : .25,32];
    } else shot = streetViews[panel] || lobbyAngle(0);
    if (panel && !paused) {
      const sweep=time*.19;
      shot=[...shot];
      const eyeLevel=skill==='edit' && view==='technique';
      const drift=eyeLevel ? .12 : view==='equipment' ? Math.min(1,shot[1]*.4) : 1;
      shot[0]+=.035*drift*Math.sin(sweep);shot[1]+=.096*drift*Math.cos(sweep);
      shot[2]+=.073*drift*Math.sin(sweep*.81);
    }
    const techniqueInset=inspecting && view==='technique' && (skill==='cinema' || skill==='mocap');
    const offset=measured ? .5-(header+record)/(2*h) : techniqueInset ? .15 : inspecting && skill==='model' && view==='technique' ? .15 : inspecting ? .085 : panel ? .15 : .035;
    const manual=!panel && !openingGeometry && stage.dataset.orbit!==undefined;
    if(manual){
      // Hold the current lens and elevation, even halfway through an automatic move.
      orbitShot ??= (displayed || shot).slice(0,5);
      shot=orbitShot.slice();
      shot[2]+=Number(stage.dataset.orbit);
    }else orbitShot=undefined;
    const lobbyOffset=portrait && !panel ? (cameraMode==='wide' ? .08 : .045) : offset;
    const target = [...shot,aimX,fraction,portrait ? lobbyOffset : 0,aimZ];
    const key = [openingGeometry,panel,cameraMode,manual,skill,lastKit,view,stage.dataset.equipmentItem,stage.dataset.demo==='go' || stage.dataset.demo==='right',portrait,stage.hasAttribute('data-tree')].join('/');
    if(paused && sampledMotion && sampledAt===time && key===framingKey && !manual &&
       camera.view?.fullWidth===w && camera.view.fullHeight===h)return false;
    if (key !== framingKey) {
      start=displayed || target;incoming=velocity;
      startedAt=displayed ? time : time-moveDuration;framingKey=key;
    }
    const progress=T.MathUtils.clamp((time-startedAt)/moveDuration,0,1);
    const blend = paused || manual ? 1 : T.MathUtils.smootherstep(progress,0,1);
    const next = blend === 1 ? target : target.map((v,i)=>{
      const carry=(incoming?.[i] || 0)*moveDuration*progress*(1-progress)**3;
      return start[i]+carry+blend*delta(v,start[i],i);
    });
    if(paused || manual)velocity=undefined;
    else if(displayed && time>sampledAt)velocity=next.map((v,i)=>delta(v,displayed[i],i)/(time-sampledAt));
    sampledAt=time;
    const changed = !displayed || next.some((v,i)=>Math.abs(v-displayed[i])>1e-7);
    if (!changed && camera.view?.fullWidth===w && camera.view.fullHeight===h) return false;
    displayed = next;
    const [height,radius,angle,pitch,fov,x,screenX,offsetY,z] = next;
    const ground = radius*Math.cos(pitch);
    camera.position.set(mark.position.x+x+ground*Math.sin(angle),
      mark.position.y+height+radius*Math.sin(pitch),mark.position.z+z+ground*Math.cos(angle));
    kit.viewer.copy(camera.position);
    camera.lookAt(mark.position.x+x,mark.position.y+height,mark.position.z+z);
    camera.fov = fov;
    camera.focus = radius;
    camera.setViewOffset(w,h,(.5-screenX)*w,offsetY*h,w,h);
    camera.updateMatrixWorld();
    return true;
  }
  return {scene,rigs,pose,framing,portraitParser:operator.parser};
}
