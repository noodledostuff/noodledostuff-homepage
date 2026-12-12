// Optional desktop-only bake. Sample the actual player after IK, gaze,
// foot planting and grip constraints. Retain the source actions alongside it.
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);

export async function bakePoses(doc,write,base){
  const {chromium}=require(process.env.PLAYWRIGHT_CORE_PATH || 'playwright-core');
  const browser=await chromium.launch({channel:'chrome'});
  try{
    const page=await browser.newPage();
    await page.goto(new URL('404.html',base).href);
    const joints=doc.skins[0].joints;
    const names=joints.map(id=>doc.nodes[id].name.replace(':',''));
    const clips=await page.evaluate(async names=>{
      const {createOperator}=await import('./assets/js/operator.js');
      const {loadStudioEquipment,studioGear}=await import('./assets/js/studio-gear.js');
      const T=await import('./assets/vendor/three/three.module.min.js');
      const actor=await createOperator(),scene=new T.Scene();
      scene.add(actor.root);
      const gear=studioGear(scene,scene,actor.root);
      const bones=names.map(name=>actor.root.getObjectByName(name));
      let face;
      actor.root.traverse(node=>{if(node.material?.name==='Skin | frontal detail')face=node;});
      const clips=[];
      for(const key of ['','cinema','edit','model','mocap','live']){
        if(key)gear.mount(key,await loadStudioEquipment(key));
        actor.begin(key);
        const frames=Math.round(30*(key?actor.duration:12));
        const clip={name:'Stage '+(key||'listening'),times:[],rotations:bones.map(()=>[]),hips:[],weights:[]};
        for(let frame=0;frame<=frames;frame++){
          const t=frame/30;
          actor.pose(t,key?t+actor.duration:Infinity,false);
          gear.show(key,t,1/30,false);
          clip.times.push(t);
          bones.forEach((bone,i)=>clip.rotations[i].push(...bone.quaternion.toArray()));
          clip.hips.push(...actor.hips.position.toArray());
          clip.weights.push(...face.morphTargetInfluences);
        }
        clips.push(clip);
      }
      return clips;
    },names);
    const performances=clips.map(({name,times,rotations,hips,weights})=>{
      const input=write(Float32Array.from(times),'SCALAR',5126);
      const channels=[],samplers=[];
      function channel(node,path,data,type){
        const output=write(Float32Array.from(data),type,5126);
        channels.push({target:{node,path},sampler:samplers.length});
        samplers.push({input,output,interpolation:'LINEAR'});
      }
      channel(joints[names.indexOf('mixamorigHips')],'translation',hips,'VEC3');
      rotations.forEach((q,i)=>channel(joints[i],'rotation',q,'VEC4'));
      channel(doc.nodes.findIndex(n=>n.mesh===0),'weights',weights,'SCALAR');
      return {name,channels,samplers};
    });
    doc.animations.unshift(...performances);
  }finally{
    await browser.close();
  }
}
