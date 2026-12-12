// Rest-pose reconstruction and motion retargeting. Source joint indices are
// stable so the capture, finger guides and equipment sockets share a rig.
import {Matrix4,Quaternion,Vector3,MathUtils} from '../assets/vendor/three/three.module.min.js';
const V=(...p)=>new Vector3(...p),Q=()=>new Quaternion();
const smooth=(a,b,x)=>MathUtils.smoothstep(x,a,b);
const {abs,exp,sin,cos,PI}=Math;

export function makeRig(doc,read){
  const {nodes}=doc,skin=doc.skins[0],joints=skin.joints;
  const original=read(skin.inverseBindMatrices);
  const rest={},parent=new Map(),arms=[];
  nodes.forEach((n,i)=>n.children?.forEach(child=>parent.set(child,i)));
  for(const [i,id] of joints.entries()){
    const name=nodes[id].name.split(':')[1],m=new Matrix4().fromArray(original,i*16).invert();
    const p=V().setFromMatrixPosition(m);
    rest[name]={id,i,p,goal:p.clone(),basis:Q().setFromRotationMatrix(m).normalize(),inverse:m.invert()};
  }
  const byId=Object.fromEntries(Object.values(rest).map(b=>[b.id,b]));
  function helper(name,base,local){
    const id=nodes.length;
    nodes.push({name,translation:local.toArray()});
    (nodes[base.id].children??=[]).push(id);
    const goal=local.clone().applyQuaternion(base.basis).add(base.goal);
    const b={id,i:joints.length,goal,p:goal.clone(),basis:base.basis.clone()};
    b.inverse=new Matrix4().compose(goal,b.basis,V(1,1,1)).invert();
    joints.push(id);rest[name]=b;
    return b;
  }

  // Keep the face and grip landmarks in their original coordinate system.
  // Restore the shoulder line, narrow the pelvis and distribute the arm
  // length between the humerus and the radius without scaling the hands.
  rest.Spine2.goal.z+=.020;
  rest.Neck.goal.z-=.009;
  for(const side of ['Left','Right']){
    const sign=side==='Left'?1:-1;
    const bone=k=>rest[side+k];
    const shoulder=bone('Shoulder'),upper=bone('Arm'),lower=bone('ForeArm'),hand=bone('Hand');
    shoulder.goal.set(sign*.062,1.428,.01);
    upper.goal.set(sign*.182,1.376,.014);
    const u=lower.p.clone().sub(upper.p),f=hand.p.clone().sub(lower.p);
    lower.goal.copy(upper.goal).add(u.clone().setLength(.286));
    hand.goal.copy(lower.goal).add(f.clone().setLength(.248));
    const shift=hand.goal.clone().sub(hand.p);
    for(const [name,b] of Object.entries(rest)){
      if(name.startsWith(side+'Hand')&&name!==side+'Hand')b.goal.add(shift);
    }
    bone('UpLeg').goal.x-=sign*.011;
    bone('Leg').goal.x-=sign*.006;
    const roll=helper(side+'ForearmRoll',lower,V(0,.114,0));
    arms.push({upper,lower,hand,shoulder,u,f,roll});
  }
  for(const b of Object.values(byId)){
    const par=byId[parent.get(b.id)];
    if(par){
      b.oldLocal=V().fromArray(nodes[b.id].translation||[0,0,0]);
      b.local=b.goal.clone().sub(par.goal).applyQuaternion(par.basis.clone().invert());
      nodes[b.id].translation=b.local.toArray();
    }
    // Keep the original orientation, including the hand roll calibration.
    const d=b.p.clone().sub(b.goal);
    b.inverse.multiply(new Matrix4().makeTranslation(d));
  }

  function weights(map){
    const sorted=Object.entries(map).filter(([,v])=>v>1e-5).sort((a,b)=>b[1]-a[1]).slice(0,4);
    const sum=sorted.reduce((n,[,v])=>n+v,0);
    return Object.fromEntries(sorted.map(([id,v])=>[id,v/sum]));
  }
  function armShape(p,bones,shirt){
    const {upper,lower,hand,u,f,roll}=arms[p.x>0?0:1];
    const from=p.clone().sub(upper.p),distal=p.clone().sub(lower.p);
    const t=from.dot(u)/u.lengthSq(),s=distal.dot(f)/f.lengthSq();
    const blend=smooth(-.115,.115,(t-1+s)*.5);
    const along=MathUtils.lerp(MathUtils.clamp(t,0,1),1+MathUtils.clamp(s,0,1),blend);
    const fade=shirt?smooth(.118,.217,abs(p.x)):1;
    const center=from.clone().add(upper.p);
    const upperAxis=upper.p.clone().addScaledVector(u,t);
    const lowerAxis=lower.p.clone().addScaledVector(f,s);
    const radial=center.sub(upperAxis.lerp(lowerAxis,blend));
    const delta=upper.goal.clone().sub(upper.p)
      .lerp(lower.goal.clone().sub(lower.p),Math.min(1,along))
      .lerp(hand.goal.clone().sub(hand.p),Math.max(0,along-1));
    // Oval upper arm, wider below the elbow on the thumb side and tapered wrist.
    // Leave clearance under the sleeve, including its folded hem.
    const biceps=.035+.085*smooth(.51,.72,t)-.055*smooth(.76,.99,t);
    const volume=shirt ? .14:MathUtils.lerp(biceps,
      .088+.118*exp(-(((s-.27)/.32)**2)),blend)*(1-smooth(.83,1,s));
    if(!shirt && s>=1){
      p.add(hand.goal.clone().sub(hand.p));return bones;
    }
    const fullness=volume*fade;
    p.addScaledVector(delta,fade).addScaledVector(radial,fullness);
    if(shirt){
      const cap=smooth(.138,.242,abs(p.x));
      const parent=arms[p.x>0?0:1].shoulder.i;
      const result={};
      for(const [id,w] of Object.entries(bones))result[id]=w*(1-cap);
      result[parent]=(result[parent]||0)+cap*(1-cap)*.45;
      result[upper.i]=(result[upper.i]||0)+cap*(1-(1-cap)*.45);
      return weights(result);
    }
    const fore=smooth(.76,1.22,along);
    const twist=smooth(.07,.86,s)*fore;
    const grasp=smooth(.82,1.08,s);
    if(grasp>.001){
      const result={[lower.i]:(fore-twist)*(1-grasp),[roll.i]:twist*(1-grasp)};
      // Preserve authored finger envelopes and the crease at the wrist.
      for(const [id,w] of Object.entries(bones)){
        const k=Number(id)===lower.i?roll.i:id;result[k]=(result[k]||0)+w*grasp;
      }
      return weights(result);
    }
    return weights({[upper.i]:1-fore,[lower.i]:fore-twist,[roll.i]:twist});
  }

  function clothing(vertex){
    const {p,v,bones}=vertex;
    const x=abs(p.x),side=p.x>0?'Left':'Right',y=p.y;
    if(v<.42){
      if(y>1.18&&x>.118)vertex.bones=armShape(p,bones,true);
      const torso=1-smooth(.148,.205,x);
      const chest=smooth(1.045,1.265,y)*(1-smooth(1.35,1.45,y));
      const drape=1-smooth(.95,1.21,y);
      p.z+=(p.z-.012)*(.048*chest+.04*drape)*torso;
      p.x*=1+(.026*chest+.042*drape)*torso;
      if(y<1.15){
        const blend=smooth(.99,1.16,y),waist=smooth(.915,1.04,y);
        vertex.bones=weights({[rest.Hips.i]:1-waist,[rest.Spine.i]:waist*(1-blend),[rest.Spine1.i]:waist*blend});
      }
    }else{
      // A slightly fuller thigh and calf, with separate flexion zones.
      const sign=Math.sign(p.x),inset=1-smooth(.76,.94,y);
      const axis=.195-.105*(y-.071);
      const offset=abs(p.x)-axis;
      const size=.075+.06*exp(-(((y-.325)/.102)**2));
      p.x+=sign*inset*(offset*size-.010*smooth(.12,.84,y));
      p.z+=(p.z-.013)*inset*size;
      if(y<.78&&y>.19){
        const t=smooth(.397,.593,y);
        vertex.bones=weights({[rest[side+'UpLeg'].i]:t,[rest[side+'Leg'].i]:1-t});
      }
    }
  }
  function reshape(m,key){
    const {p,w,j}=m;
    for(let i=0;i<p.length/3;i++){
      const pt=V().fromArray(p,3*i);
      if(key==='arms'&&abs(pt.x)>.178){
        const bones={};
        for(let k=i*4;k<i*4+4;k++)if(w[k])bones[j[k]]=w[k];
        const updated=armShape(pt,bones,false);
        w.fill(0,i*4,i*4+4);j.fill(0,i*4,i*4+4);
        Object.entries(updated).forEach(([id,value],k)=>{j[4*i+k]=+id;w[4*i+k]=value;});
      }
      if(key==='neck'){
        const taper=Math.sin(MathUtils.clamp((pt.y-1.448)/.038,0,1)*PI);
        pt.x*=1-.045*taper;pt.z-=.003*taper;
      }
      pt.toArray(p,i*3);
    }
  }

  // Reconstruct each recorded wrist in chest space, solve a new elbow in
  // the original bend plane, then restore the captured palm orientation.
  function retarget(clip){
    const rotations=new Map();
    for(const c of clip.channels){
      if(c.target.path!=='rotation')continue;
      const sampler=clip.samplers[c.sampler],q=read(sampler.output);
      rotations.set(c.target.node,{sampler,q});
    }
    for(const {shoulder,upper,lower,hand,roll} of arms){
      const count=Math.max(...[upper,lower,hand].map(b=>rotations.get(b.id).q.length/4));
      const frames=clip.samplers.find(s=>doc.accessors[s.input].count===count).input;
      const output=[upper,lower,hand,roll].map(()=>new Float32Array(4*count));
      const twist=new Float32Array(count);
      for(let frame=0;frame<count;frame++){
        const rotation=b=>{
          const {q}=rotations.get(b.id);
          return Q().fromArray(q,q.length===4?0:frame*4).normalize();
        };
        const clav=rotation(shoulder),humerus=clav.clone().multiply(rotation(upper));
        const radius=humerus.clone().multiply(rotation(lower)),palm=radius.clone().multiply(rotation(hand));
        const oldShoulder=upper.oldLocal.clone().applyQuaternion(clav).add(shoulder.oldLocal);
        const origin=upper.local.clone().applyQuaternion(clav).add(shoulder.local);
        const oldElbow=lower.oldLocal.clone().applyQuaternion(humerus).add(oldShoulder);
        const goal=hand.oldLocal.clone().applyQuaternion(radius).add(oldElbow);
        const upperArm=lower.local.length(),forearm=hand.local.length();
        const axis=goal.clone().sub(origin),reach=MathUtils.clamp(axis.length(),abs(upperArm-forearm)+.0001,upperArm+forearm-.0001);
        axis.normalize();
        const pole=oldElbow.clone().sub(origin);
        pole.addScaledVector(axis,-pole.dot(axis)).normalize();
        const along=(upperArm**2-forearm**2+reach**2)/(2*reach);
        const hi=axis.clone().multiplyScalar(along).addScaledVector(pole,Math.sqrt(Math.max(0,upperArm**2-along**2)));
        const lo=axis.clone().multiplyScalar(reach).sub(hi);
        function align(q,bone,dir){
          const from=bone.local.clone().applyQuaternion(q).normalize();
          return Q().setFromUnitVectors(from,dir.normalize()).multiply(q);
        }
        const a=align(humerus,lower,hi),b=align(radius,hand,lo);
        const wrist=b.clone().invert().multiply(palm);
        const local=wrist.clone().multiply(Q().fromArray(nodes[hand.id].rotation).invert());
        const angle=2*Math.atan2(local.y,local.w);
        twist[frame]=Math.atan2(sin(angle),cos(angle))*.63;
        const turns=[clav.invert().multiply(a),a.clone().invert().multiply(b),wrist];
        for(const [i,q] of turns.entries())q.normalize().toArray(output[i],4*frame);
      }
      // Suppress short, alternating spikes in the capture's wrist roll
      // without changing the hand or the contact point of a prop.
      const axis=V(0,1,0);
      for(let i=0;i<count;i++){
        const at=k=>twist[MathUtils.clamp(i+k,0,count-1)];
        const roll=(at(-2)+4*at(-1)+6*at(0)+4*at(1)+at(2))/16;
        Q().setFromAxisAngle(axis,roll).toArray(output[3],4*i);
      }
      [upper,lower,hand].forEach((b,i)=>{
        const {sampler}=rotations.get(b.id);
        sampler.values=output[i];sampler.input=frames;
      });
      const sampler=clip.samplers.push({input:frames,values:output[3],interpolation:'LINEAR'})-1;
      clip.channels.push({target:{node:roll.id,path:'rotation'},sampler});
    }
  }
  return {rest,clothing,reshape,retarget,helper,
    get inverseBind(){return new Float32Array(Object.values(rest).sort((a,b)=>a.i-b.i).flatMap(b=>b.inverse.toArray()));}};
}
