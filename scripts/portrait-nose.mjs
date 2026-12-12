// The frontal projection puts skin from the nasal rim inside the nostrils.
// Bake occlusion on the recessed faces only. Leave the scanned silhouette,
// photo, UVs and expression shapes intact. Coordinates are bind-pose mm.
export function shadeNose({p,n}){
  const smooth=(lo,hi,x)=>{
    const t=Math.max(0,Math.min(1,(x-lo)/(hi-lo)));
    return t*t*(3-2*t);
  };
  const colors=new Uint8Array(p.length/3*4).fill(255);
  for(let i=0;i<p.length;i+=3){
    const x=Math.abs(p[i]*1000+.24), y=p[i+1]*1000-1575, z=p[i+2]*1000;
    if(x>15||y< -10||y>13||z<138)continue;

    // Soften the downward normals on the columella toward the tip. The
    // exporter normalizes them before octahedral compression.
    const bridge=(1-smooth(1.6,6,x))*(1-smooth(2,9,Math.abs(y)))*smooth(146,153,z);
    const tip=(1-smooth(0,13,x))*smooth(155,163,z)*(1-smooth(2,10,Math.abs(y-2)));
    const wrap=Math.min(.7,.68*bridge+.15*tip);
    n[i]*=1-.45*wrap;
    n[i+1]*=1-.83*wrap;
    n[i+2]+=.6*wrap;

    // The threshold follows the rim as it recedes toward each cheek.
    const cavity=smooth(2.6,5.35,x)*(1-smooth(10,14,x))*smooth(-3,1,y)
      *(1-smooth(5,8,y))*(1-smooth(157,162,z+x*.75));
    const k=i/3*4;
    colors[k]=Math.round(255*(1-.86*cavity));
    colors[k+1]=colors[k+2]=Math.round(255*(1-.90*cavity));
  }
  return colors;
}
