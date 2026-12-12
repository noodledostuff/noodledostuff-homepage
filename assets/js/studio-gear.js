import * as T from '../vendor/three/three.module.min.js';
import {MeshoptDecoder} from '../vendor/meshoptimizer/meshopt_decoder.module.js';
import {sceneLoader} from './street-loader.js';
import {unpackPacket} from './street-packet.js';

export const disciplines=['cinema','edit','model','mocap','live'];
export async function loadStudioEquipment(key){
  if(!disciplines.includes(key))throw Error('Unknown discipline');
  const revision={cinema:6,edit:4,model:3,mocap:4,live:10}[key];
  const url=new URL('../models/equipment/'+key+'.glb.gz?v='+revision,import.meta.url);
  const response=await fetch(url);
  if(!response.ok)throw Error('Equipment download failed ('+response.status+')');
  const bytes=await unpackPacket(response.body);
  const file=await sceneLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes,new URL('.',url).href);
  return file.scene;
}

export function studioLights(actorScene,streetLights){
  // Fixed fixture counts keep kit switches from recompiling every street material.
  return [...new Set([actorScene,streetLights])].map(parent=>{
    return [0,1,2].map(()=>{
      const lamp=new T.SpotLight(0xffffff,0,6,.98,.76,2);
      lamp.visible=false;parent.add(lamp,lamp.target);return lamp;
    });
  });
}

export function studioGear(scene,actorScene,character,streetLights=scene,rigs=studioLights(actorScene,streetLights)){
  // Preserve the authored grips and animation tracks, replacing the preview meshes inside them.
  function mountGrip(key,equipment){
    const socket=character.getObjectByName('Grip_'+key);
    const original=character.getObjectByName('Kit_'+key);
    const held=equipment.getObjectByName('Held_'+key);
    held.name=original.name;held.position.copy(original.position);held.quaternion.copy(original.quaternion);
    // Seat the shaft between the three finger pads. The axial offset keeps
    // the nib on the slate, whose normal is oblique to the writing hand.
    if(key==='model')held.position.set(-.006,-.0041,-.006);
    if(key==='mocap'){
      held.position.set(-.009,0,-.012);
      // Only slim the rubber grip, preserving the calibrated marker spacing.
      const handle=held.children.find(part=>part.material?.name==='Grip elastomer');
      handle?.scale.set(8/11,1,8/11);
    }
    socket.remove(original);socket.add(held);held.visible=false;
    return held;
  }
  const kits={},bounds={},items={},phase={value:1},viewer=new T.Vector3();
  let slate,impeller,marker,sightlines,lock,backlight,meter;
  const performerHead=character.getObjectByName('mixamorigHead');
  const luminance={value:false};
  const contact={value:new T.Vector4()}, cueTime={value:0};
  const nib=new T.Vector3(.01,-.037,.014),touch=new T.Vector3();
  const fingertip=character.getObjectByName('mixamorigRightHandIndex3');
  const tracked=new T.Vector3();
  const sensors=[new T.Vector3(-.75,1.34,-1.68),new T.Vector3(.86,1.34,-1.35)];
  const axis=new T.Vector3(0,1,0),direction=new T.Vector3(),ray=new T.Object3D();
  function framingCorners(root){
    root.updateWorldMatrix(true,true);
    const inverse=root.matrixWorld.clone().invert(),local=new T.Matrix4();
    const box=new T.Box3(),part=new T.Box3();
    root.traverse(node=>{
      if(!node.isMesh || node.userData.groundShadow || !node.geometry.attributes.position)return;
      if(!node.geometry.boundingBox)node.geometry.computeBoundingBox();
      local.multiplyMatrices(inverse,node.matrixWorld);
      box.union(part.copy(node.geometry.boundingBox).applyMatrix4(local));
    });
    const points=[];
    if(!box.isEmpty())for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])
      for(const z of [box.min.z,box.max.z])points.push(new T.Vector3(x,y,z));
    return {root,points};
  }
  function mount(key,equipment){
    const set=equipment.getObjectByName('Set_'+key),held=mountGrip(key,equipment);
    scene.add(set);set.visible=false;
    kits[key]={set,held};
    if(key==='edit'){
      const stand=new T.Vector3(.86,0,-1.05);
      set.rotation.y=-.85;
      set.position.set(.35,0,-1.12).sub(stand.clone().applyQuaternion(set.quaternion));
    }
    if(key==='model'){
      slate=mountGrip('model_slate',equipment);impeller=equipment.getObjectByName('Impeller');
      impeller.position.set(.82,.652,-1.1);set.add(impeller);
      // The supplied stylus ends at the ferrule, 6 mm short of the display.
      // Extend it to the glass on the contact frames of the drawing clip.
      const point=new T.Mesh(new T.CylinderGeometry(.0046,.0008,.006,12),
        new T.MeshStandardMaterial({color:0xffcc53,metalness:.55,roughness:.31}));
      point.name='Stylus_nib';
      point.position.copy(nib);point.position.y+=.003;held.add(point);
    }
    const stageBounds=framingCorners(set),handBounds=framingCorners(held);
    bounds[key]=[stageBounds,handBounds];
    items[key]=[handBounds,stageBounds];
    if(key==='edit')set.traverse(part=>{
      if(part.material?.name==='review face')items.edit=[framingCorners(part),handBounds];
    });
    if(key==='model'){
      const cabinet=set.getObjectByName('LED_cabinet_3');
      items.model=[cabinet ? framingCorners(cabinet) : stageBounds,framingCorners(slate),framingCorners(impeller)];
    }
    const faders=key==='live' && set.getObjectByName('Fader_bank_13_24');
    if(faders)items.live[1]=framingCorners(faders);
    if(key==='live'){
      let bank;
      set.traverse(part=>{if(part.material?.name==='LEDs and meters, green')bank=part;});
      const strip=bank && framingCorners(bank);
      if(strip?.points.length){
        // Inspect the center bank closely enough to distinguish individual segments.
        const mid=(strip.points[0].x+strip.points[strip.points.length-1].x)/2;
        for(const point of strip.points)point.x=mid+(point.x-mid)*.34;
        items.live.push(strip);
      }
    }
    const surfaces=new Set();
    for(const part of [set,held,key==='model' && slate])if(part)part.traverse(node=>{if(node.material)surfaces.add(node.material);});
    for(const material of surfaces){
      material.onBeforeCompile=shader=>{
        shader.uniforms.kitPhase=phase;
        shader.vertexShader='varying vec3 kitWorld;\n'+shader.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\n kitWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
        shader.fragmentShader='uniform float kitPhase; varying vec3 kitWorld;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
          if(kitPhase<1.){
            vec3 cell=floor(kitWorld*155.);
            float noise=fract(sin(dot(cell,vec3(17.1,51.7,9.2)))*4375.1);
            float reveal=.70*clamp(kitWorld.y/1.95,0.,1.)+.29*noise;
            if(reveal>=kitPhase)discard;
            outgoingLight+=vec3(.28,.86,.91)*(1.-smoothstep(0.,.085,kitPhase-reveal));
          }
          #include <opaque_fragment>`);
      };
    }
    if(key==='cinema')backlight=[...surfaces].find(m=>m.name==='Warm backlight diffuser');
    if(key==='live'){
      meter=[...surfaces].find(m=>m.name==='LEDs and meters, green');
      if(meter){
        const reveal=meter.onBeforeCompile;
        meter.customProgramCacheKey=()=>'meter-segments';
        meter.onBeforeCompile=shader=>{
          reveal(shader);
          shader.uniforms.cueTime=cueTime;
          // Quantize to the console's actual ten separate LED rows. Keep the
          // status buttons below the meter bridge on their own steady circuit.
          shader.vertexShader='uniform float cueTime; varying float segment;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
            #include <begin_vertex>
            float channel=floor((position.x+1.024)/.0598);
            float row=floor((position.y-.0215)/.00925);
            float level=5.6+2.4*sin(cueTime*5.3+channel*.84)+1.6*sin(cueTime*11.+channel*2.3);
            segment=row<0.?1.:smoothstep(row-.4,row+.4,level);
          `);
          shader.fragmentShader='varying float segment;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
            #include <emissivemap_fragment>
            diffuseColor.rgb*=mix(.18,1.,segment);
            totalEmissiveRadiance*=segment;
          `);
        };
      }
    }
    const client=[...surfaces].find(m=>['Client reference picture','slate face'].includes(m.name));
    if(client){
      const reveal=client.onBeforeCompile;
      client.customProgramCacheKey=()=>'touch-screen';
      client.roughness=.30;
      client.onBeforeCompile=shader=>{
        reveal(shader);
        shader.uniforms.clientLuminance=luminance;
        shader.uniforms.contact=contact;
        shader.fragmentShader='uniform bool clientLuminance; uniform vec4 contact;\n'+shader.fragmentShader
          .replace('#include <map_fragment>',
            '#include <map_fragment>\nif(clientLuminance) diffuseColor.rgb=vec3(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)));')
          .replace('#include <emissivemap_fragment>',
            '#include <emissivemap_fragment>\nif(clientLuminance) totalEmissiveRadiance=vec3(dot(totalEmissiveRadiance,vec3(.2126,.7152,.0722)));')
          .replace('#include <opaque_fragment>',`
            float radius=length(kitWorld-contact.xyz);
            float aa=clamp(fwidth(radius),.00015,.0016);
            float cursor=1.-smoothstep(.00045,.00045+aa,abs(radius-.008));
            outgoingLight*=1.-.42*contact.w*(1.-smoothstep(.003,.020,radius));
            outgoingLight+=vec3(1.2,1.,.32)*cursor*contact.w;
            #include <opaque_fragment>
          `);
      };
    }
    const optic=[...surfaces].find(m=>m.name==='Camera_01_lens');
    if(optic){
      const reveal=optic.onBeforeCompile;
      optic.customProgramCacheKey=()=>'coated-camera-lens';
      optic.onBeforeCompile=shader=>{
        reveal(shader);
        shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
          float angle=1.-abs(dot(normal,normalize(vViewPosition)));
          outgoingLight+=mix(vec3(.006,.025,.032),vec3(.08,.034,.17),smoothstep(.01,.46,angle))*angle;
          #include <opaque_fragment>
        `);
      };
    }
    const markerPaint=[...surfaces].find(m=>m.name==='Retroreflective ceramic');
    if(markerPaint){
      markerPaint.metalness=.08;
      markerPaint.roughness=.39;
      markerPaint.emissive.setHex(0x808c8f);
    }
    const wall=[...surfaces].find(material=>material.name==='Tracked LED face');
    if(wall){
      // Keep the physical wall's image tied to the production camera, including in the road reflection.
      const reveal=wall.onBeforeCompile;
      wall.customProgramCacheKey=()=>'tracked-led-panorama';
      wall.onBeforeCompile=shader=>{
        reveal(shader);shader.uniforms.wallViewer={value:viewer};
        shader.fragmentShader='uniform vec3 wallViewer;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
          vec3 direction=normalize(kitWorld-wallViewer);
          vec2 wallUV=vec2(fract(.60+atan(direction.x,-direction.z)*.15915494),
                           .44-asin(clamp(direction.y,-1.,1.))*.31830989);
          wallUV=clamp((wallUV-vec2(.25))/vec2(.6875,.5),vec2(0.),vec2(1.));
          totalEmissiveRadiance*=texture2D(emissiveMap,wallUV).rgb;
        `);
      };
    }
    if(key==='mocap'){
      marker=held.getObjectByName('Tracked_marker');
      if(marker){
        const ink=new T.MeshBasicMaterial({color:0x91f8dc,transparent:true,opacity:.85,depthWrite:false,toneMapped:false});
        sightlines=new T.InstancedMesh(new T.CylinderGeometry(.005,.005,1,6,1,true),ink,sensors.length);
        sightlines.name='Tracking rays';sightlines.frustumCulled=false;
        lock=new T.Mesh(new T.RingGeometry(.019,.024,32),ink);
        lock.name='Tracked marker';sightlines.visible=lock.visible=false;set.add(sightlines,lock);
      }
    }
  }
  const lightPlans={
    cinema:[[.91,1.70,-1.12,0xffdfb7,22],[-.94,1.29,-1.84,0xd6e9ff,14]],
    edit:[[.35,1.09,-1.10,0xc1d6ea,1.6]],
    model:[[.96,1.10,-1.93,0x8cd9ff,6.6],[-.52,1.08,-1.94,0xf4a1c8,4.0]],
    mocap:[[.86,1.34,-1.35,0xee4535,.18],[-.75,1.34,-1.68,0xee4535,.18]],
    live:[[.48,1.09,.90,0xabdec8,.28]]
  };
  const screenPosition=new T.Vector3(),screenTarget=new T.Vector3(),rimTarget=new T.Vector3();
  let selected='',age=1;
  function show(key,t,dt,still,technique=false,demo){
    if(!kits[key])key='';
    if(key!==selected){
      if(kits[selected])kits[selected].set.visible=kits[selected].held.visible=false;
      selected=key;age=0;
      for(const lamps of rigs)for(const lamp of lamps)lamp.visible=!!key;
    }
    if(slate)slate.visible=key==='model';
    const kit=kits[key];
    age=still?1:Math.min(1,age+dt*1.8);
    phase.value=age;
    if(kit){
      kit.set.visible=kit.held.visible=true;kit.held.scale.setScalar(1);
      if(slate?.visible)slate.scale.setScalar(1);
      if(key==='model')impeller.rotation.y=t*.25;
    }
    const rimStudy=key==='cinema' && technique;
    const keyOff=rimStudy && demo==='off';
    if(rimStudy && performerHead){
      performerHead.getWorldPosition(rimTarget);
      actorScene.worldToLocal(rimTarget);rimTarget.y-=.13;
    }
    const standby=key==='live' && technique && demo!=='go';
    luminance.value=key==='edit' && technique && demo==='luma';
    if(key==='cinema' && backlight){
      backlight.emissiveIntensity=keyOff ? 0 : 1;
      // With the LEDs off, only light reflected by the gray diffuser remains.
      backlight.color.setScalar(keyOff ? .12 : 1);
    }
    if(key==='live' && meter){
      cueTime.value=t;
      meter.emissiveIntensity=standby ? 0 : 1;
    }
    if(sightlines){
      sightlines.visible=key==='mocap' && technique;
      sightlines.count=demo==='single' ? 1 : sensors.length;
      lock.visible=sightlines.visible && sightlines.count===sensors.length;
    }
    if(sightlines?.visible){
      marker.getWorldPosition(tracked);kits.mocap.set.worldToLocal(tracked);
      for(let i=0;i<sightlines.count;i++){
        direction.subVectors(tracked,sensors[i]);ray.scale.y=direction.length();
        ray.position.lerpVectors(sensors[i],tracked,.5);ray.quaternion.setFromUnitVectors(axis,direction.normalize());
        ray.updateMatrix();sightlines.setMatrixAt(i,ray.matrix);
      }
      sightlines.instanceMatrix.needsUpdate=true;
      lock.position.copy(tracked);lock.lookAt(viewer);
    }
    const screen=key==='model'?slate:['edit','live'].includes(key)?kit.held:null;
    if(screen){
      if(key==='model' || (key==='edit' && fingertip)){
        if(key==='model')kit.held.localToWorld(touch.copy(nib));
        else fingertip.localToWorld(touch.set(0,.028,0));
        screen.worldToLocal(touch);
        const pressure=1-T.MathUtils.smoothstep(touch.z,.014,.024);
        screen.localToWorld(touch.setZ(.009));
        contact.value.set(touch.x,touch.y,touch.z,pressure);
      }
      if(key==='live')screenPosition.set(.012,.047,-.014);
      else screenPosition.set(.02,.05,.025);
      screenTarget.copy(screenPosition);screenTarget.z+=key==='live' ? -.38 : .38;
      screen.localToWorld(screenPosition);screen.localToWorld(screenTarget);
      actorScene.worldToLocal(screenPosition);actorScene.worldToLocal(screenTarget);
    }
    for(const lamps of rigs){
      lamps.forEach((lamp,i)=>{
        const mark=lightPlans[key]?.[i];
        if(mark){
          lamp.position.set(mark[0],mark[1],mark[2]);
          if(rimStudy && performerHead && i===0)lamp.target.position.copy(rimTarget);
          else if(key==='model')lamp.target.position.set(.82,.73,-1.10);
          else if(key==='live')lamp.target.position.set(.51,.85,.43);
          else lamp.target.position.set(0,key==='cinema'?1.07:1.23,0);
          lamp.color.setHex(mark[3]);
          const power=rimStudy ? (i===0 ? 44 : 7) : mark[4];
          lamp.intensity=i===0 && (keyOff || standby) ? 0 : power*age;
        }else if(i===2 && screen){
          lamp.position.copy(screenPosition);lamp.target.position.copy(screenTarget);
          lamp.color.setHex(key==='live'?0xa8dfe5:0xcbdef0);lamp.intensity=(key==='live'?.015:.14)*age;
        }else lamp.intensity=0;
      });
    }
  }
  return {mount,show,viewer,bounds,items};
}
