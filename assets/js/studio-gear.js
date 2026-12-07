import * as T from '../vendor/three/three.module.min.js';
import {MeshoptDecoder} from '../vendor/meshoptimizer/meshopt_decoder.module.js';
import {sceneLoader} from './street-loader.js';
import {unpackPacket} from './street-packet.js';

export const disciplines=['cinema','edit','model','mocap','live'];
export async function loadStudioEquipment(key){
  if(!disciplines.includes(key))throw Error('Unknown discipline');
  const url=new URL('../models/equipment/'+key+'.glb.gz?v=3',import.meta.url);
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
    socket.remove(original);socket.add(held);held.visible=false;
    return held;
  }
  const kits={},phase={value:1},viewer=new T.Vector3();
  let slate,impeller,marker,sightlines;
  const cluster=new T.Vector3(),tracked=new T.Vector3();
  const sightPositions=new T.Float32BufferAttribute([-.75,1.34,-1.68,0,0,0,.86,1.34,-1.35,0,0,0],3);
  function mount(key,equipment){
    const set=equipment.getObjectByName('Set_'+key),held=mountGrip(key,equipment);
    scene.add(set);set.visible=false;
    kits[key]={set,held};
    if(key==='edit'){
      const stand=new T.Vector3(.86,0,-1.05);
      set.rotation.y=-.65;
      set.position.copy(stand).sub(stand.clone().applyQuaternion(set.quaternion));
    }
    if(key==='model'){
      slate=mountGrip('model_slate',equipment);impeller=equipment.getObjectByName('Impeller');
      impeller.position.set(.82,.652,-1.1);set.add(impeller);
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
      held.traverse(part=>{if(part.material?.name==='Retroreflective ceramic')marker=part;});
      if(marker){
        const vertices=marker.geometry.getAttribute('position');
        let tip=0;
        for(let i=1;i<vertices.count;i++)if(vertices.getY(i)>vertices.getY(tip))tip=i;
        cluster.fromBufferAttribute(vertices,tip);
        const geometry=new T.BufferGeometry().setAttribute('position',sightPositions);
        sightlines=new T.LineSegments(geometry,new T.LineBasicMaterial({
          color:0x9ef1de,transparent:true,opacity:.68,depthWrite:false,toneMapped:false
        }));
        sightlines.frustumCulled=false;sightlines.visible=false;set.add(sightlines);
      }
    }
  }
  const lightPlans={
    cinema:[[.91,1.70,-1.12,0xffdfb7,22],[-.94,1.29,-1.84,0xd6e9ff,14]],
    edit:[[.86,1.09,-1.03,0xc1d6ea,1.6]],
    model:[[.96,1.10,-1.93,0xb5d5ff,5.2],[-.52,1.08,-1.94,0xf0cc9d,3.4]],
    mocap:[[.86,1.34,-1.35,0xee4535,.18],[-.75,1.34,-1.68,0xee4535,.18]],
    live:[[.48,1.09,.90,0x78e997,.55]]
  };
  const screenPosition=new T.Vector3(),screenTarget=new T.Vector3();
  let selected='',age=1;
  function show(key,t,dt,still,technique=false){
    if(!kits[key])key='';
    if(key!==selected){
      if(kits[selected])kits[selected].set.visible=kits[selected].held.visible=false;
      selected=key;age=0;
      if(key)for(const lamps of rigs)for(const lamp of lamps)lamp.visible=true;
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
    if(sightlines)sightlines.visible=key==='mocap' && technique;
    if(sightlines?.visible){
      tracked.copy(cluster);marker.localToWorld(tracked);kits.mocap.set.worldToLocal(tracked);
      sightPositions.setXYZ(1,tracked.x,tracked.y,tracked.z);
      sightPositions.setXYZ(3,tracked.x,tracked.y,tracked.z);
      sightPositions.needsUpdate=true;
    }
    const screen=key==='model'?slate:['edit','live'].includes(key)?kit.held:null;
    if(screen){
      if(key==='live')screenPosition.set(0,.11,.007);
      else screenPosition.set(.02,.05,.025);
      screenTarget.copy(screenPosition);screenTarget.z+=.38;
      screen.localToWorld(screenPosition);screen.localToWorld(screenTarget);
      actorScene.worldToLocal(screenPosition);actorScene.worldToLocal(screenTarget);
    }
    for(const lamps of rigs){
      lamps.forEach((lamp,i)=>{
        const mark=lightPlans[key]?.[i];
        if(mark){
          lamp.position.set(mark[0],mark[1],mark[2]);
          if(key==='model')lamp.target.position.set(.82,.73,-1.10);
          else lamp.target.position.set(0,key==='cinema'?1.07:1.23,0);
          lamp.color.setHex(mark[3]);lamp.intensity=mark[4]*age;
        }else if(i===2 && screen){
          lamp.position.copy(screenPosition);lamp.target.position.copy(screenTarget);
          lamp.color.setHex(key==='live'?0xff5539:0xcbdef0);lamp.intensity=(key==='live'?.015:.14)*age;
        }else lamp.intensity=0;
      });
    }
  }
  return {mount,show,viewer};
}
