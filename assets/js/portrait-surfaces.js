import * as T from '../vendor/three/three.module.min.js';

import {markTransform,markInks} from './noodle-mark.js';

// Draw the shared vector outline once. Mipmaps keep the print legible at
// changing distances on both the main thread and the offscreen renderer.
let print;
function shirtPrint(){
  if(print)return print;
  const canvas=typeof OffscreenCanvas==='function'?new OffscreenCanvas(256,256):document.createElement('canvas');
  canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d');
  // Fit the 128 × 120 drawing to the square decal with a clear outer texel
  // margin. The dark fabric already supplies the silhouette around the ink.
  ctx.setTransform(2,0,0,2,0,8);
  ctx.transform(...markTransform);
  for(const {fill,path} of markInks) {
    ctx.fillStyle=fill;
    ctx.fill(new Path2D(path),'evenodd');
  }
  print=new T.CanvasTexture(canvas);
  print.premultiplyAlpha=true;
  print.flipY=false;
  return print;
}

// The bind-space folds and hem loops are baked by scripts/portrait-tailoring.mjs.
export function dressOperator(mesh) {
  const material=mesh.material;
  material.roughness=.84;
  material.onBeforeCompile=shirtShader;
}

function shirtShader(shader) {
  shader.uniforms.noodlePrint={value:shirtPrint()};
  shader.fragmentShader='uniform sampler2D noodlePrint;\n'+shader.fragmentShader.replace('#include <map_fragment>', `
    #include <map_fragment>
    vec2 uvShirt=vMapUv;
    float aa=max(.0002,fwidth(uvShirt.y));
    if(uvShirt.y<.41){
      diffuseColor.rgb*=vec3(.79,.89,1.04);
      // The front and the back occupy separate islands of the clothing atlas.
      vec2 badge=uvShirt.x<.36 ? (uvShirt-vec2(.218,.135))/vec2(.047,.037)
                               : (uvShirt-vec2(.53,.175))/vec2(.14,.111);
      vec4 mark=texture2D(noodlePrint,badge+.5)*step(max(abs(badge.x),abs(badge.y)),.5);
      diffuseColor.rgb=diffuseColor.rgb*(1.-mark.a)+mark.rgb;

      // Collar binding and the short safety-yellow marks on the right sleeve.
      if(uvShirt.x<.35){
        vec2 band=(uvShirt-vec2(.180,.022))/vec2(.045,.050);
        float binding=length(band);
        diffuseColor.rgb*=mix(.55,1.,smoothstep(1.04,1.12,binding));
        diffuseColor.rgb+=.006*(1.-smoothstep(.008,.018+aa*18.,abs(binding-1.10)));
      }
      if(uvShirt.x>.69){
        float cuff=uvShirt.y-(uvShirt.y>.27?.390:.232);
        diffuseColor.rgb*=mix(1.,.44,smoothstep(-.007-aa,-.007+aa,cuff));
        diffuseColor.rgb+=.045*(1.-smoothstep(.0005,.0005+aa,abs(cuff+.007)));
        vec2 tape=uvShirt-vec2(.819,.359);
        tape.x+=.65*tape.y;
        float stripe=max(abs(abs(tape.x)-.0065)-.004,abs(tape.y)-.012);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.94,.75,.025),1.-smoothstep(-aa,aa,stripe));
      }
    }
  `).replace('#include <opaque_fragment>',`
    float grazing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    outgoingLight+=vec3(.017,.033,.055)*grazing*grazing;
    #include <opaque_fragment>
  `);
}

export function lightSkin(material, eyeLight) {
  material.roughness=.66;
  const eyes=material.name==='Skin | frontal detail';
  material.customProgramCacheKey=()=>eyes?'portrait-eyes':'portrait-skin';
  material.onBeforeCompile=shader=>{
    // Keep the same soft edge response on both sides of the neck seam.
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 viewRay=normalize(vViewPosition);
      float rim=1.-clamp(dot(viewRay,normal),0.,1.);
      vec3 scatter=mix(vec3(.11,.038,.017),vec3(.035,.10,.20),smoothstep(-.65,.65,normal.x));
      #ifdef USE_COLOR_ALPHA
        scatter*=vColor.rgb;
      #endif
      float wrap=rim*rim*smoothstep(-.8,.15,normal.y);
      // Soft bounced storefront light across the eye sockets and lower jaw.
      float top=smoothstep(-.8,.3,normal.y);
      outgoingLight+=diffuseColor.rgb*vec3(.102,.080,.07)*(.5+.5*top)+scatter*wrap;
      #include <opaque_fragment>
    `);
    if(!eyes)return;
    // Follow the weighted corneal vertices on the original UV island.
    shader.uniforms.eyeLight=eyeLight;
    shader.fragmentShader='uniform float eyeLight;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 iris=(vMapUv-vec2(vMapUv.x<.52?.430:.614,.474))*vec2(55.,73.);
      float width=clamp(fwidth(iris.y)*.65,.045,.7);
      vec2 lightSpot=iris+vec2(.27,.23)-normal.xy*.26+viewRay.xy*.32;
      float glint=1.-smoothstep(.14-width,.14+width,length(lightSpot));
      float cornea=1.-smoothstep(.65,1.,length(iris));
      outgoingLight+=eyeLight*cornea*(glint*vec3(.36,.44,.52)+vec3(.018,.012,.008));
      #include <opaque_fragment>
    `);
  };
}

// The core is fully opaque. Only the combed layers and fringe use coverage.
export function groom(mesh,sway){
  const mat=mesh.material;
  if(!mat.alphaTest)return;
  const wisps=mat.name.includes('fiber clumps');
  const pos=mesh.geometry.attributes.position;
  const flow=new Float32Array(pos.count*2);
  for(let i=0;i<pos.count;i++){
    const y=pos.getY(i);
    flow[2*i]=1;
    flow[2*i+1]=1-T.MathUtils.smoothstep(y,1.54,1.715);
  }
  mesh.geometry.setAttribute('strandFlow',new T.BufferAttribute(flow,2));
  mat.map.anisotropy=4;
  mat.roughness=.73;
  mat.sheen=.14;
  mat.sheenColor.set(0x726963);
  mat.sheenRoughness=.65;
  if(wisps){mat.anisotropy=.19;mat.anisotropyRotation=Math.PI/2;}
  mat.alphaTest=wisps ? .24 : .23;
  const multi={value:false};
  mesh.onBeforeRender=renderer=>{
    multi.value=(renderer.getRenderTarget()?.samples||0)>1;
    mat.alphaToCoverage=multi.value;
  };
  mat.onBeforeCompile=shader=>{
    shader.uniforms.hairMS=multi;
    shader.uniforms.hairSway=sway;
    shader.vertexShader='attribute vec2 strandFlow; varying float density; uniform vec3 hairSway;\n'+
      shader.vertexShader.replace('#include <skinning_vertex>',`
        #include <skinning_vertex>
        density=strandFlow.x;
        transformed+=strandFlow.y*hairSway;
      `);
    shader.fragmentShader='uniform bool hairMS; varying float density;\n'+
      shader.fragmentShader.replace('#include <alphatest_fragment>',`
        float coverage=diffuseColor.a*density;
        if(hairMS){
          float width=clamp(fwidth(coverage),0.12,0.38);
          coverage=smoothstep(alphaTest-width,alphaTest+width,coverage);
          if(coverage<.02)discard;
        }else if(coverage<alphaTest)discard;
      `).replace('#include <opaque_fragment>',`
        #include <opaque_fragment>
        if(hairMS)gl_FragColor.a=coverage;
      `);
  };
}
