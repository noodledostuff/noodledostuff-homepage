import {unpackPacket} from './street-packet.js';
import {MeshoptDecoder} from '../vendor/meshoptimizer/meshopt_decoder.module.js';

function packet(bytes) {
  const length = new DataView(bytes).getUint32(0,true);
  const layout = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes,4,length)));
  const body = 4 + length;
  function unpack([offset,length,count,type,size,normalized,mode]) {
    const src = new Uint8Array(bytes,body+offset,length);
    const array = new globalThis[type](count*size);
    const out = new Uint8Array(array.buffer), stride = array.BYTES_PER_ELEMENT*size;
    if (mode === 1) MeshoptDecoder.decodeVertexBuffer(out,count,stride,src);
    else if (mode === 2) MeshoptDecoder.decodeIndexSequence(out,count,stride,src);
    else out.set(src);
    return {array,size,normalized:!!normalized};
  }
  return {layout,unpack};
}

function extendShape(shape,patch,unpack){
  const mask=unpack(patch.mask).array;
  for(const [key,view] of Object.entries(patch.a)){
    const attr=shape.a[key],rest=unpack(view).array,first=attr.array,step=attr.size;
    if(!rest.length)continue;
    if(!first.length){attr.array=rest;continue;}
    const joined=new first.constructor(first.length+rest.length);
    let a=0,b=0;
    for(let vertex=0,dst=0;dst<joined.length;vertex++){
      if(mask[vertex>>3]&(1<<(vertex&7)))for(let k=0;k<step;k++)joined[dst++]=first[a++];
      else for(let k=0;k<step;k++)joined[dst++]=rest[b++];
    }
    if(a!==first.length || b!==rest.length)throw Error('Street vertex mask does not match');
    attr.array=joined;
  }
  shape.i=unpack(patch.i);
}

function decodeLayout(bytes,remaining) {
  const {layout,unpack}=packet(bytes);
  const tail=remaining && packet(remaining);
  if(tail && tail.layout.geometry.length!==layout.geometry.length)throw Error('Street layout mismatch');
  const shapes=layout.geometry.map((g,index)=>{
    const shape={a:Object.fromEntries(Object.entries(g.a).map(([k,v])=>[k,unpack(v)])),
      i:unpack(g.i),s:g.s};
    const patch=tail?.layout.geometry[index];
    if(patch)extendShape(shape,patch,tail.unpack);
    return shape;
  });
  const geometry=[], retained=new Map();
  for (const node of layout.nodes) {
    if (node.parts) {
      node.g = geometry.length;
      geometry.push(join(node.parts,shapes,node.s));
      delete node.parts;
    } else {
      if (!retained.has(node.g)) {
        retained.set(node.g,geometry.length);
        geometry.push(shapes[node.g]);
      }
      node.g = retained.get(node.g);
    }
    if (node.instances) node.instances = unpack(node.instances);
  }
  return {...layout,geometry};
}

// Expand the authored street-block batches off the render thread. The inverse
// transpose keeps the normals correct for nonuniform and mirrored placements.
function join(parts,shapes,sphere) {
  let vertices=0, indices=0;
  for (const [id] of parts) {
    vertices+=shapes[id].a.position.array.length/3;
    indices+=shapes[id].i.array.length;
  }
  const a={};
  for (const [name,{size}] of Object.entries(shapes[parts[0][0]].a)) {
    a[name]={array:new Float32Array(vertices*size),size,normalized:false};
  }
  const index=vertices>65535 ? new Uint32Array(indices) : new Uint16Array(indices);
  let base=0, offset=0;
  for (const [id,m] of parts) {
    const source=shapes[id], {position,normal,uv,tangent}=source.a;
    const p=position.array, n=normal.array, u=uv.array, t=tangent?.array;
    const minimum=position.normalized ? -1 : -Infinity;
    const ps=position.normalized ? 32767 : 1, ns=normal.normalized ? 127 : 1, us=uv.normalized ? 65535 : 1;
    const [xx,xy,xz,,yx,yy,yz,,zx,zy,zz,,tx,ty,tz]=m;
    const ax=yy*zz-yz*zy, ay=yz*zx-yx*zz, az=yx*zy-yy*zx;
    const bx=zy*xz-zz*xy, by=zz*xx-zx*xz, bz=zx*xy-zy*xx;
    const cx=xy*yz-xz*yy, cy=xz*yx-xx*yz, cz=xx*yy-xy*yx;
    const sign=xx*ax+xy*ay+xz*az<0 ? -1 : 1;
    for(let v=0;v<p.length/3;v++) {
      const k=v*3, dest=(base+v)*3;
      const x=Math.max(minimum,p[k]/ps), y=Math.max(minimum,p[k+1]/ps), z=Math.max(minimum,p[k+2]/ps);
      a.position.array[dest]=xx*x+yx*y+zx*z+tx;
      a.position.array[dest+1]=xy*x+yy*y+zy*z+ty;
      a.position.array[dest+2]=xz*x+yz*y+zz*z+tz;
      const nx=Math.max(-1,n[k]/ns), ny=Math.max(-1,n[k+1]/ns), nz=Math.max(-1,n[k+2]/ns);
      const dx=ax*nx+bx*ny+cx*nz, dy=ay*nx+by*ny+cy*nz, dz=az*nx+bz*ny+cz*nz;
      const norm=sign/(Math.sqrt(dx*dx+dy*dy+dz*dz)||1);
      a.normal.array[dest]=dx*norm; a.normal.array[dest+1]=dy*norm; a.normal.array[dest+2]=dz*norm;
      a.uv.array[(base+v)*2]=u[v*2]/us;
      a.uv.array[(base+v)*2+1]=u[v*2+1]/us;
      if(t){
        const j=v*4, dest=(base+v)*4;
        const x=Math.max(-1,t[j]/127),y=Math.max(-1,t[j+1]/127),z=Math.max(-1,t[j+2]/127);
        const dx=xx*x+yx*y+zx*z, dy=xy*x+yy*y+zy*z, dz=xz*x+yz*y+zz*z;
        const norm=1/(Math.sqrt(dx*dx+dy*dy+dz*dz)||1);
        a.tangent.array[dest]=dx*norm; a.tangent.array[dest+1]=dy*norm;
        a.tangent.array[dest+2]=dz*norm; a.tangent.array[dest+3]=Math.max(-1,t[j+3]/127)*sign;
      }
    }
    const src=source.i.array;
    for(let j=0;j<src.length;j+=3){
      index[offset++]=base+src[j];
      index[offset++]=base+src[j+(sign<0?2:1)];
      index[offset++]=base+src[j+(sign<0?1:2)];
    }
    base+=p.length/3;
  }
  return {a,i:{array:index,size:1,normalized:false},s:sphere};
}

export async function prepareLayout({data}){
  await MeshoptDecoder.ready;
  const encoded=data.entry || data;
  const [base,remaining]=await Promise.all([unpackPacket(encoded),data.tail && unpackPacket(data.tail)]);
  const layout=decodeLayout(base,remaining);
  const transfer=[];
  for(const g of layout.geometry)for(const v of [g.i,...Object.values(g.a)])transfer.push(v.array.buffer);
  for(const n of layout.nodes)if(n.instances)transfer.push(n.instances.array.buffer);
  if(layout.continuation && !remaining){
    layout.entryPacket=encoded;transfer.push(encoded);
  }else delete layout.continuation;
  return [layout,transfer];
}
