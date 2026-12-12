import {Vector3,MathUtils} from '../assets/vendor/three/three.module.min.js';

// Fit corneal curvature and a pair of rotation centres to the photographed
// eyes. Keep the lid rims on the head, and the original 51 expression shapes.
export function addEyes(rig,{p,n,uv,j,w}){
  const head=rig.rest.Head;
  for(const side of ['Left','Right']){
    const left=side==='Left',u=left?.614:.430;
    const center=new Vector3(left?.0263:-.0263,1.6184,.1205);
    const pivot=center.clone().sub(head.goal).applyQuaternion(head.basis.clone().invert());
    const eye=rig.helper(side+'Eye',head,pivot);
    for(let i=0;i<uv.length/2;i++){
      const x=uv[i*2]-u,y=uv[i*2+1]-.474;
      const r=Math.hypot(x/.041,(y+(left?1:-1)*x*.075)/.0125);
      if(r>1.18)continue;
      const mask=1-MathUtils.smoothstep(r,.30,1.18);
      const radial=new Vector3().fromArray(p,3*i).sub(center);
      const surface=new Vector3().fromArray(n,3*i);
      const rise=.00135*mask;
      p[3*i+2]+=rise;
      radial.z+=rise;
      surface.lerp(radial.normalize(),.78*mask).normalize().toArray(n,i*3);
      const weight=mask*(1-MathUtils.smoothstep(Math.abs(x),.014,.034));
      w.set([1-weight,weight,0,0],4*i);
      j.set([head.i,eye.i,0,0],4*i);
    }
  }
}
