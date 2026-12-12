// Shape the original cotton and denim scan in metres. Preserve its UV islands
// and interpolate skinning weights at the new wrinkle and hem vertices.
import {Vector3,MathUtils} from '../assets/vendor/three/three.module.min.js';

export function tailor(mesh,skin,write,rig,doc,read){
  const original=doc.meshes[12].primitives[0],src=original.attributes;
  const points=read(src.POSITION),normals=read(src.NORMAL),uv=read(src.TEXCOORD_0);
  const joints=read(src.JOINTS_0),weights=read(src.WEIGHTS_0),index=read(original.indices);
  const smooth=(a,b,n)=>MathUtils.smoothstep(n,a,b);
  const {abs,sin,cos,exp}=Math;
  const G=(x,width)=>exp(-(x*x)/(width*width));
  const raw=[],weld=new Map(),edges=new Map(),indices=[],verts=[];
  const vec=()=>new Vector3();
  for(let i=0;i<points.length/3;i++){
    const p=vec().fromArray(points,3*i),n=vec().fromArray(normals,3*i);
    const key=p.toArray().map(c=>Math.round(c*1e4)).join(',');
    if(!weld.has(key))weld.set(key,i);
    const bones={};
    for(let j=4*i;j<4*i+4;j++)if(weights[j])bones[joints[j]]=weights[j];
    raw.push({p,n,u:uv[i*2],v:uv[i*2+1],bones,id:weld.get(key)});
  }
  // Physical edges survive UV seams, which appear twice at the same point.
  for(let i=0;i<index.length;i++){
    const a=index[i],b=index[i%3===2?i-2:i+1],x=raw[a].id,y=raw[b].id;
    const key=Math.min(x,y)*raw.length+Math.max(x,y);
    if(edges.has(key))edges.delete(key);
    else edges.set(key,[a,b]);
  }
  const midpoint=new Map();
  function split(a,b){
    const key=Math.min(a,b)*points.length+Math.max(a,b);
    if(midpoint.has(key))return midpoint.get(key);
    const l=raw[a],r=raw[b],bones={};
    for(const vertex of [l,r])for(const [j,w] of Object.entries(vertex.bones))bones[j]=(bones[j]||0)+w*.5;
    const p=l.p.clone().lerp(r.p,.5);
    // Project onto the two tangent planes to round the silhouette.
    const along=r.p.clone().sub(l.p);
    p.addScaledVector(l.n,-along.dot(l.n)/8).addScaledVector(r.n,along.dot(r.n)/8);
    const id=raw.push({p,n:l.n.clone().lerp(r.n,.5).normalize(),u:(l.u+r.u)/2,v:(l.v+r.v)/2,bones})-1;
    midpoint.set(key,id);
    return id;
  }
  for(let i=0;i<index.length;i+=3){
    const a=index[i],b=index[i+1],c=index[i+2],ab=split(a,b),bc=split(b,c),ca=split(c,a);
    indices.push(a,ab,ca,ab,b,bc,ca,bc,c,ab,bc,ca);
  }
  function drape(x,y,z,shirt){
    if(shirt){
      const waist=1-smooth(.96,1.19,y);
      const pull=y+.36*x+.042*sin(x*13+1);
      const crease=G(pull-.988,.014)-.55*G(pull-1.014,.022);
      const cuff=smooth(.18,.25,abs(x))*sin(99*y+63*abs(x)+17*z)*.0016;
      return cuff+smooth(.883,.925,y)*(1-smooth(1.22,1.405,y))*(1-smooth(.148,.215,abs(x)))*
        (.007*crease+.003*waist*sin(118*y+24*x+1.9*sin(24*x))+.0023*sin(x*68+9*y+20*z)+
          .0027*sin(45*y-18*x+1.6*sin(22*x)));
    }
    const ankle=G(y-.145,.082),knee=G(y-.48,.09),hip=G(y-.79,.081);
    const t=y+.31*x+.01*sin(z*24+x*31);
    return (.0045*ankle+.003*knee+.0035*hip)*(sin(128*t)+.48*sin(180*t+27*z))
      +.0014*sin(22*y+50*x-19*z);
  }
  for(const vertex of raw){
    rig.clothing(vertex);
    const {p,n,u,v,bones}=vertex,shirt=v<.42;
    const {x,y,z}=p;
    const d=drape(x,y,z,shirt),step=.0003;
    const slope=vec().set(drape(x+step,y,z,shirt)-d,drape(x,y+step,z,shirt)-d,drape(x,y,z+step,shirt)-d).divideScalar(step);
    slope.addScaledVector(n,-n.dot(slope));
    if(!shirt){
      p.z-=(z-.012)*.115*smooth(.85,.935,y);
      p.y-=.031*(1-smooth(.09,.23,y));
      p.x+=Math.sign(x)*.003*(1-smooth(.08,.19,y));
    }
    const extra=shirt ? .004+.006*smooth(.206,.26,abs(x))+.002*smooth(1.39,1.435,y) : .0035;
    p.addScaledVector(n,d+extra);
    n.sub(slope).normalize();
    verts.push({p,n,u,v,bones,shade:shirt?1:.96});
  }
  // Turn the exposed cut edges back into the material, then round over the lip.
  const rings=new Map();
  function hem(i){
    if(rings.has(i))return rings.get(i);
    const v=verts[i],{p,n}=v;
    const arm=p.y>1.19;
    const direction=arm?
      vec().set(Math.sign(p.x)*.66,-.75,0):vec().set(0,-1,0);
    const path=[[.002,.0008],[.004,.0005],[.005,-.0015],[.003,-.006]];
    const ring=[i];
    v.shade=.76;
    path.forEach(([along,depth],k)=>{
      const top=p.clone().addScaledVector(direction,along).addScaledVector(n,depth);
      const normal=n.clone().multiplyScalar(Math.cos((k+1)*.72)).addScaledVector(direction,Math.sin((k+1)*.72)).normalize();
      ring.push(verts.push({...v,p:top,n:normal,shade:[.76,.8,.58,.34][k]})-1);
    });
    rings.set(i,ring);return ring;
  }
  function stitch(a,b){
    const l=hem(a),r=hem(b);
    for(let j=1;j<l.length;j++)indices.push(r[j-1],l[j-1],l[j],r[j-1],l[j],r[j]);
  }
  for(const [a,b] of edges.values()){
    if(raw[a].p.y>1.41 || (raw[a].v>.42 && raw[a].p.y>.85))continue;
    const m=split(a,b);
    stitch(a,m);stitch(m,b);
  }
  // Build a curved pocket welt on the jeans atlas. Sample the posed surface's
  // UV triangle so the piping carries the same hip and leg weights as the denim.
  const pocketFaces=[];
  for(let i=0;i<indices.length;i+=3){
    const tri=indices.slice(i,i+3).map(index=>verts[index]);
    if(tri.every(a=>a.u>.545&&a.u<.735&&a.v>.423&&a.v<.65))pocketFaces.push(tri);
  }
  function onDenim(u,v,h,shade){
    for(const [a,b,c] of pocketFaces){
      const x=b.u-a.u,y=b.v-a.v,z=c.u-a.u,w=c.v-a.v;
      const det=x*w-z*y;
      if(abs(det)<1e-9)continue;
      const f=((u-a.u)*w-(v-a.v)*z)/det,g=((v-a.v)*x-(u-a.u)*y)/det;
      if(f<-.0001||g<-.0001||f+g>1.0001)continue;
      const p=vec(),n=vec(),bones={};
      for(const [pt,k] of [[a,1-f-g],[b,f],[c,g]]){
        p.addScaledVector(pt.p,k);n.addScaledVector(pt.n,k);
        for(const [joint,weight] of Object.entries(pt.bones))bones[joint]=(bones[joint]||0)+k*weight;
      }
      n.normalize();p.addScaledVector(n,h);
      return verts.push({p,n,bones,u,v,shade})-1;
    }
    throw Error('Pocket outside the front panel at '+u+', '+v);
  }
  const lip=[[0,.002,.26],[.002,.004,.37],[.003,.006,1.25],[.004,.0065,1.6],
    [.005,.006,1.08],[.007,.005,.92],[.009,.0001,.63]];
  for(let i=0;i<=28;i++){
    const u=.590+.065*i/28,t=(u-.619)/.036;
    for(const [j,[dv,h,tone]] of lip.entries()){
      const k=onDenim(u,.515-.036*t*t-.012*t+dv,h,tone);
      if(i&&j){
        const a=k-lip.length;
        indices.push(a-1,a,k-1,a,k,k-1);
      }
    }
  }
  // A continuous rib knit closes the split between the scanned front and
  // back panels. The rows roll over into the neck rather than ending flat.
  const boneIndex=part=>skin.joints.findIndex(id=>doc.nodes[id].name==='mixamorig:'+part);
  const neck=boneIndex('Neck'),spine=boneIndex('Spine2');
  const collar=[
    [.096,.077,1.453,1.402,.46],[.092,.085,1.464,1.412,.50],
    [.091,.084,1.469,1.415,.9],[.089,.082,1.471,1.417,.7],
    [.085,.078,1.473,1.426,.62],[.078,.071,1.477,1.442,.71],
    [.074,.069,1.478,1.446,.82],[.071,.065,1.477,1.447,.56],
    [.061,.054,1.467,1.437,.28]
  ];
  const start=verts.length,cols=72;
  collar.forEach(([rx,rz,high,low,shade],j)=>{
    for(let i=0;i<=cols;i++){
      const a=2*Math.PI*i/cols,f=Math.max(cos(a),0)**1.65;
      const p=vec().set(rx*sin(a)-.003,high+(low-high)*f-.007*f*smooth(3,6,j),.018+rz*cos(a));
      const rise=j>5?.95:.48;
      const n=vec().set(sin(a),rise,cos(a)).normalize();
      const t=(.32-.24*f)*(.5+j/12);
      const bones={[neck]:t,[spine]:1-t};
      verts.push({p,n,u:.429+.025*i/cols,v:.21-j*.001,bones,shade});
      if(i===cols||j===0)continue;
      const k=start+j*(cols+1)+i,b=k-cols-1;
      indices.push(b,b+1,k,k,b+1,k+1);
    }
  });
  const position=[],normal=[],texcoord=[],joint=[],weight=[],color=[];
  for(const {p,n,u,v,bones,shade} of verts){
    position.push(...p.toArray().map(x=>Math.round(x*16384)/16384));
    normal.push(...n.toArray().map(x=>Math.round(x*32767)),0);
    texcoord.push(Math.round(u*65535),Math.round(v*65535));
    const light=Math.round(255*shade);
    color.push(light,light,light,255);
    const pairs=Object.entries(bones).sort((a,b)=>b[1]-a[1]).slice(0,4);
    const sum=pairs.reduce((n,[,w])=>n+w,0);
    let remaining=255;
    for(let k=0;k<4;k++){
      if(!pairs[k]){joint.push(0);weight.push(0);continue;}
      const w=k===pairs.length-1?remaining:Math.min(remaining,Math.round(pairs[k][1]*255/sum));
      joint.push(Number(pairs[k][0]));weight.push(w);remaining-=w;
    }
  }
  const prim=mesh.primitives[0];
  prim.attributes={
    POSITION:write(new Float32Array(position),'VEC3',5126),
    NORMAL:write(new Int16Array(normal),'VEC3',5122,true,8,false,'OCTAHEDRAL'),
    TEXCOORD_0:write(new Uint16Array(texcoord),'VEC2',5123,true),
    JOINTS_0:write(new Uint8Array(joint),'VEC4',5121),
    WEIGHTS_0:write(new Uint8Array(weight),'VEC4',5121,true),
    COLOR_0:write(new Uint8Array(color),'VEC4',5121,true)
  };
  prim.indices=write(new Uint16Array(indices),'SCALAR',5123,false,undefined,true);
}
