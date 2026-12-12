import {Vector3,MathUtils} from '../assets/vendor/three/three.module.min.js';

const {PI,sin,cos,abs,pow}=Math;
const tau=2*PI,lerp=MathUtils.lerp;
const fade=(a,b,x)=>MathUtils.smoothstep(x,a,b);
const V=(...p)=>new Vector3(...p);

export function haircut(doc,rig,raw){
  const head=rig.rest.Head.i;
  let seed=4321;
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const result=[];
  function create(name,material){
    const geometry={p:[],uv:[],n:[],index:[],j:[],w:[],colors:[],material};
    result.push({name,geometry});
    function vertex(p,uv,n,shade){
      geometry.p.push(...p.toArray());
      geometry.uv.push(...uv);
      geometry.n.push(...n.normalize().toArray());
      geometry.j.push(head,0,0,0);geometry.w.push(1,0,0,0);
      const l=Math.round(shade*255);
      geometry.colors.push(l,l,l,255);
      return geometry.p.length/3-1;
    }
    return {vertex,index:geometry.index};
  }

  // Continuous, opaque, closed scalp. Both poles are welded, as is the
  // occipital seam. The lower fan closes inside the cranium above the neck.
  function hairline(a){
    const back=(1-cos(a))*.5;
    return 1.093+1.093*back+.029*sin(3*a)-.036*cos(4*a)+
      .278*Math.exp(-(((abs(Math.atan2(sin(a),cos(a)))-1.08)/.255)**2))-
      .175*Math.exp(-(((abs(Math.atan2(sin(a),cos(a)))-1.61)/.23)**2));
  }
  function scalp(a,t,lift=0){
    const theta=hairline(a)*t;
    const r=sin(theta),back=(1-cos(a))*.5;
    const taper=fade(.74,1,t);
    const x=(.094-.007*taper)*sin(a)*r-.006*(1-r);
    const z=.036+(.109-.019*taper)*cos(a)*r;
    const y=1.612+.127*cos(theta)-.007*back;
    const n=V(sin(a)*r,.84*cos(theta),cos(a)*r).normalize();
    const ripple=(.0015*sin(a*9+5*t)+.001*sin(16*a-4*t))*r;
    const p=V(x,y,z).addScaledVector(n,lift+ripple);
    return {p,n};
  }
  const material=structuredClone(doc.materials[9]);
  material.name='Hair | solid root volume';
  delete material.alphaMode;delete material.alphaCutoff;
  material.doubleSided=false;
  material.pbrMetallicRoughness.roughnessFactor=.84;
  const cap=create('Sculpted scalp',doc.materials.push(material)-1);
  const cols=72,rows=28;
  const crown=cap.vertex(V(-.006,1.739,.036),[.5,.5],V(0,1,0),.85);
  for(let j=1;j<=rows;j++)for(let i=0;i<cols;i++){
    const a=i/cols*tau,t=j/rows,{p,n}=scalp(a,t);
    const k=cap.vertex(p,[.5+.46*sin(a)*t,.43+.32*cos(a)*t],n,.63+.22*(1-t));
    const next=i===cols-1?k+1-cols:k+1;
    if(j===1)cap.index.push(crown,k,next);
    else cap.index.push(k-cols,k,next,next,next-cols,k-cols);
  }
  const bottom=cap.vertex(V(0,1.607,.032),[.5,.5],V(0,-1,0),.48);
  for(let i=0;i<cols;i++)cap.index.push(bottom,1+(rows-1)*cols+(i+1)%cols,1+(rows-1)*cols+i);

  // The photographed parting is retained on its original UVs. Fold the two
  // flat corners into the head and let the separate temple locks take over.
  const fringe=raw(doc.meshes[4].primitives[0]);
  fringe.colors=[];
  for(let i=0;i<fringe.p.length;i+=3){
    const x=abs(fringe.p[i]),y=fringe.p[i+1],edge=fade(.045,.079,x)*(1-fade(1.578,1.664,y));
    const hem=1.601+.023*fade(.042,.067,x)+.003*sin(940*x)+.005*cos(540*x);
    const alpha=fade(hem-.006,hem+.017,y)*(1-.74*fade(.086,.104,x));
    fringe.colors.push(255,255,255,Math.round(255*alpha));
    fringe.p[i]*=1-.17*edge-.08*fade(.087,.13,x);
    fringe.p[i+1]+=.009*edge-.008*fade(1.706,1.765,y);
    fringe.p[i+2]-=.057*edge;
    fringe.j.set([head,0,0,0],i/3*4);fringe.w.set([1,0,0,0],i/3*4);
  }
  result.push({name:'Photographic fringe',geometry:fringe});

  // Rooted curved strips follow the solid skull. Distinct lengths and layered
  // depths break up the outlines without individual sub-pixel tube geometry.
  doc.materials[18].pbrMetallicRoughness.baseColorFactor=[1,.86,.66,1];
  material.pbrMetallicRoughness.baseColorFactor=[.94,.83,.67,1];
  const hair=create('Combed layers',18);
  const strands=(path,across,length,surface=hair)=>{
    for(let j=0;j<=length;j++)for(let i=0;i<=across;i++){
      const t=j/length,u=i/across;
      const k=surface.vertex(...path(u,t));
      if(i===across||j===length)continue;
      const next=k+across+1;
      surface.index.push(k,next,k+1,k+1,next,next+1);
    }
  };
  for(const sign of [-1,1]){
    for(let layer=0;layer<3;layer++){
      const count=[33,27,24][layer];
      for(let i=0;i<count;i++){
        const f=(i+.42*rnd())/count;
        const az=sign*lerp(.62,3.26,f);
        const start=.015+.06*rnd()+[.0,.25,.43][layer];
        const end=1+.084*rnd()-[.047,.016,-.009][layer];
        const curve=.12+.29*rnd(),amp=.026+.049*rnd(),width=.007+.011*rnd();
        const volume=(.005+.007*rnd())*(1-.16*layer);
        const stripe=[0,1,4,5,0,5,2,3][Math.floor(rnd()*8)];
        const light=.50+.50*rnd();
        strands((u,t)=>{
          const h=lerp(start,end,t),s=2*u-1;
          const a=az+sign*(curve*(t-1)+amp*sin(8*t+az*7));
          const lift=-.003+volume*sin(PI*pow(t,.93))+.002*layer-.002*s*s;
          const {p,n}=scalp(a,Math.min(h,1),lift);
          const spread=width*(.55+.45*sin(PI*t))*(1-.95*fade(.56,1,t));
          const tangent=V(cos(a),.09*sin(az*4),-sin(a)).normalize();
          p.addScaledVector(tangent,s*spread);
          const tail=Math.max(h-1,0);
          p.y-=tail*.215;
          p.z+=tail*fade(.2,.7,f)*.077;
          p.x*=1-tail*.44;
          p.x+=sign*.004*fade(.72,1,t)*sin(3*az);
          n.addScaledVector(tangent,s*.2);
          return [p,[(stripe+.04+.92*u)/8,.025+.95*t],n,light];
        },3,13);
      }
    }
    // Feathering around each ear. Roots penetrate the opaque underlayer.
    for(let i=0;i<20;i++){
      const a=sign*(.71+1.06*i/20),r=rnd();
      const height=1.601+.025*r+.006*cos(6*a);
      const root=scalp(a*.75,.45,-.004).p;
      const mid=scalp(a,.76,.008+.004*r).p;
      const end=V(sign*(.072+.018*r),height,.039+.067*cos(a));
      const tangent=V(cos(a),0,-sin(a));
      strands((u,t)=>{
        const p=root.clone().lerp(mid,t).lerp(mid.clone().lerp(end,t),t);
        p.x+=sign*.014*sin(t*PI);
        p.z+=.006*sin(6*t+8*a)*t;
        p.addScaledVector(tangent,(u-.5)*.014*(1-.96*fade(.51,1,t)));
        return [p,[([0,1,4,2,5][i%5]+.05+.9*u)/8,.05+.92*t],V(sin(a),1-t,cos(a)),.72];
      },3,12);
    }
  }
  // Carry the wavy parting over the temples and crown. Each lock follows a
  // different patch of the photographed hair and tucks into the base at its root.
  const locks=create('Swept temples and crown',fringe.material);
  // Taper toward the sideburn in front of the ear, overlapping the fringe.
  for(const sign of [-1,1])for(let i=0;i<16;i++){
    const f=i/15,angle=sign*(.73+.65*f),variant=rnd();
    const root=scalp(angle*.69,.39,.003).p;
    const middle=V(sign*(.091+.011*f),1.686,.123-.044*f);
    const tip=V(sign*(.068+.022*f),1.601+.019*Math.abs(f-.67)+.011*variant,.12-.056*f);
    const tangent=V(cos(angle),0,-sin(angle));
    strands((u,t)=>{
      const p=root.clone().lerp(middle,t).lerp(middle.clone().lerp(tip,t),t);
      const s=2*u-1;
      p.x+=sign*.006*sin(6*t+f)*sin(PI*t);
      p.addScaledVector(tangent,s*(.007+.004*variant)*(1-.98*fade(.52,1,t)));
      p.z+=.004*sin(7*t+angle);
      const n=V(sin(angle),1-t,cos(angle)).addScaledVector(tangent,.27*s);
      return [p,[(sign>0?.697:.319)+s*.038+.024*variant,.264+t*.11],n,.51+.32*variant];
    },3,11,locks);
  }
  for(const sign of [-1,1])for(let i=0;i<42;i++){
    const f=(i+rnd()*.55)/42;
    const side=sign*(.76+f*2.52),behind=fade(.13,.55,f);
    const start=.02+.29*rnd(),length=.78+.145*rnd()+behind*.063;
    const phase=.5+rnd()*5,arc=.12+.28*rnd();
    const width=.005+.006*rnd(),height=.006+.006*rnd();
    const u0=sign<0?.310+.051*rnd():.676+.041*rnd();
    const depth=.233+.025*rnd();
    const shade=.49+.29*rnd();
    strands((u,t)=>{
      const h=lerp(start,length,t),s=2*u-1;
      const a=side+sign*(arc*(t-1)+.074*sin(6*t+phase));
      const lift=height*pow(sin(PI*t),.68)+.0005+.002*t-.006*s*s;
      const {p,n}=scalp(a,h,lift);
      const tangent=V(cos(a),.09*cos(phase+t*7),-sin(a)).normalize();
      const spread=width*(.42+.58*sin(PI*t))*(1-.98*fade(.65,1,t));
      p.addScaledVector(tangent,s*spread);
      p.y+=.003*sin(9*t+phase);
      n.addScaledVector(tangent,.37*s);
      return [p,[u0+sign*(t-.5)*.066+s*.042,depth+t*(.117-.039*behind)],n,shade];
    },4,13,locks);
  }
  return result;
}
