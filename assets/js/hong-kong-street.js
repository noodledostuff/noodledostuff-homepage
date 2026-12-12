import {streetFromLayout,preparedAsset,finishStreet} from './street-layout.js';
import { streetWeather } from './street-weather.js?v=quality-3';
import { streetOperator } from './street-operator.js?v=opening-13';
import {packedGeometry,sceneBuffer,streetBoot,streetResponse} from './street-boot.js?v=roof-2';
import * as T from '../vendor/three/three.module.min.js';
import { MeshoptDecoder } from '../vendor/meshoptimizer/meshopt_decoder.module.js';
import { Reflector } from '../vendor/three/Reflector.js';
import {sceneLoader} from './street-loader.js';

const views = [
  [[191.6, 1.72, -3], [193.3, 4.2, -39], 60],
  [[189.2, 1.70, -22.9], [184.2, 1.9, -31], 62],
  [[193.2, 1.65, -41.3], [201, 1.95, -35.6], 57],
  [[201, 25, -42], [181, 15, -15], 58],
];

// The WebP stores log-encoded linear HDR. Decode before the sky enters either reflection pass.
async function sceneTexture(url){
  if(streetBoot?.images && /(?:opening|billboard-[^/]+)\.webp$/.test(url.pathname) && typeof createImageBitmap==='function'){
    const texture=new T.Texture(await streetBoot.images.decode(url,true));texture.needsUpdate=true;return texture;
  }
  if(typeof document!=='undefined')return new T.TextureLoader().loadAsync(url.href);
  const response=await streetResponse(url);
  if(!response.ok)throw Error('Unable to load '+url.pathname);
  const bitmap=await createImageBitmap(await response.blob(),{imageOrientation:'flipY',colorSpaceConversion:'none',premultiplyAlpha:'none'});
  const texture=new T.Texture(bitmap);texture.needsUpdate=true;return texture;
}

async function panoramaTexture(file) {
  const panorama=await sceneTexture(new URL('../models/hong-kong-street/'+file,import.meta.url));
  panorama.wrapS = T.RepeatWrapping;
  return panorama;
}

async function nightSky(compact, progressive) {
  const file = compact ? 'shanghai-bund-night-compact.webp' : progressive ? 'shanghai-opening.webp' : 'shanghai-bund-night.webp';
  const panorama = await panoramaTexture(file);
  const sky = new T.Mesh(new T.SphereGeometry(300, 40, 24), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false,
    uniforms: { panorama: { value: panorama } },
    vertexShader: `varying vec3 ray;
      void main() {
        ray = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
        gl_Position.z = gl_Position.w;
      }`,
    fragmentShader: `varying vec3 ray;
      uniform sampler2D panorama;
      void main() {
        vec3 d = normalize(ray);
        vec2 uv = vec2(atan(d.z, d.x) * .15915494 + .13, asin(d.y) * .40 + .544);
        vec3 radiance = (exp2(texture2D(panorama, uv).rgb * 18.) - 1.) / 512.;
        float luminance = dot(radiance, vec3(.2126, .7152, .0722));
        radiance /= 1. + .48 * luminance;
        // Fade the photographed promenade below the silhouette of the modelled block.
        vec3 sky = mix(vec3(.012, .018, .028), radiance * vec3(.33, .44, .64) + vec3(.002, .004, .011),
                       smoothstep(-.075, .015, d.y));
        gl_FragColor = vec4(sky, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  sky.renderOrder = -1;
  return sky;
}

function shopLighting(world) {
  // Positions are just outside the fish counter, diner canopy and shop signs.
  for (const [x,y,z,color,intensity,reach] of [
    [186.2,2.65,-29.2,0xffe4c8,39,9], [186.4,2.9,-32,0xffba87,19,8],
    [199.1,3.1,-36,0xffc497,60,12], [200,3.6,-33,0xff7064,19,8],
    [187.5,4.1,-21.8,0xff685b,58,12], [199.4,3.4,-23,0x66e3ff,79,11],
    [187.3,3.7,4.7,0xff9148,69,11], [199.7,3.1,-1.8,0x66ceff,98,12],
  ]) {
    const light = new T.PointLight(color, intensity, reach);
    light.position.set(x,y,z);
    world.add(light);
  }
}

const surfaceNoise = `
  float surfaceHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float surfaceNoise(vec2 p) {
    vec2 i = floor(p), t = fract(p);
    t = t*t*(3.-2.*t);
    return mix(mix(surfaceHash(i), surfaceHash(i+vec2(1,0)), t.x),
               mix(surfaceHash(i+vec2(0,1)), surfaceHash(i+vec2(1)), t.x), t.y);
  }
`;

// Walls, windows and ordinary surfaces can use one PBR program. A white texel is
// the identity for each missing texture, so it preserves the material's authored values.
function streetSurface(material, neutralMap, wall, windows) {
  if (wall) material.envMapIntensity = 1.45;
  const suppliedNormal = !!material.normalMap;
  if (neutralMap) {
    if (!suppliedNormal) material.normalMap = neutralMap;
    // Select the shared cutout shader. This threshold uploads as exactly zero in float32.
    if (material.side === T.DoubleSide && material.alphaTest === 0) material.alphaTest = Number.MIN_VALUE;
    for (const name of ['map','aoMap','metalnessMap','roughnessMap','emissiveMap']) {
      if (!material[name]) material[name] = neutralMap;
    }
  }
  material.onBeforeCompile = shader => {
    shader.uniforms.sampleNormal = {value:suppliedNormal};
    shader.uniforms.weatheredWall = {value:wall};
    shader.uniforms.litWindows = {value:windows};
    shader.uniforms.glazedTile = {value:material.name.includes('_Tiles_') ? 1 : 0};
    shader.vertexShader = 'varying vec3 streetWorld;\n' + shader.vertexShader.replace(
      '#include <project_vertex>', `
      #include <project_vertex>
      streetWorld = (modelMatrix *
        #ifdef USE_INSTANCING
          instanceMatrix *
        #endif
        vec4(transformed, 1.)).xyz;`);
    shader.fragmentShader = `varying vec3 streetWorld;
      uniform bool weatheredWall, litWindows, sampleNormal;
      uniform float glazedTile;
      ${surfaceNoise}
    ` + shader.fragmentShader.replace('#include <roughnessmap_fragment>', `
      #include <roughnessmap_fragment>
      if (weatheredWall) {
          vec2 p = vec2(dot(streetWorld.xz - vec2(193., -30.), vec2(.98, 1.07)), streetWorld.y);
          float dampness = surfaceNoise(p * vec2(.84, .61));
          float run = surfaceNoise(vec2(p.x * 7. + dampness * .9, p.y * .48));
          float pixelSize = max(fwidth(p.x), fwidth(p.y));
          float chips = mix(surfaceNoise(p * 24.), .5, smoothstep(.018, .055, pixelSize));
          float splash = 1. - smoothstep(.09, .88 + .35*dampness, p.y);
          float wet = smoothstep(.30, .76, .48*dampness + .52*run + .18*splash);
          wet *= 1. - .48*smoothstep(.69, .89, chips);
          // The rougher grout keeps a broader highlight than the glazed tile faces.
          float glaze = glazedTile * (1. - smoothstep(.81, .98, roughnessFactor));
          vec3 face = normalize(cross(dFdx(streetWorld), dFdy(streetWorld)));
          float exposedWall = 1. - smoothstep(.35, .8, abs(face.y));
          wet *= exposedWall;
          float gloss = max(wet, exposedWall * .48*glaze);
          diffuseColor.rgb *= mix(vec3(1.), vec3(.57, .55, .52), wet);
          roughnessFactor = mix(roughnessFactor, mix(.23, .105, glaze) + .075*chips, gloss);
      }
    `).replace('#include <normal_fragment_maps>', `
      if (sampleNormal) {
        #include <normal_fragment_maps>
      }`).replace('#include <emissivemap_fragment>', `
      #include <emissivemap_fragment>
      if (litWindows) {
          float pane = 1. - smoothstep(.41, .69, roughnessFactor);
          float occupancy = .5 + .25*sin(dot(streetWorld.xz, vec2(.67,.31)) + streetWorld.y*1.15)
          + .25*sin(dot(streetWorld.xz, vec2(.44,-.76)) - streetWorld.y*.53);
          float lit = smoothstep(.46, .72, occupancy);
          vec3 lamp = mix(vec3(1., .56, .24), vec3(.57, .83, 1.), smoothstep(.78, .91, occupancy));
          totalEmissiveRadiance += lamp * diffuseColor.rgb * (4.5 * pane * lit);
      }
    `).replace('#include <opaque_fragment>', `
      if (weatheredWall && !all(lessThanEqual(abs(outgoingLight), vec3(65504.)))) {
        outgoingLight = diffuseColor.rgb * .08;
      }
      #include <opaque_fragment>`);
  };
}

// Composite reflection radiance into the original asphalt BRDF before tone mapping.
// World-space puddles continue across tile seams and follow the actual road footprint.
function wetAsphalt(material, uniforms) {
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = 'varying vec3 roadWorld;\n' + shader.vertexShader.replace(
      '#include <project_vertex>',
      '#include <project_vertex>\nroadWorld = (modelMatrix *\n#ifdef USE_INSTANCING\ninstanceMatrix *\n#endif\nvec4(transformed, 1.)).xyz;'
    );
    shader.fragmentShader = `varying vec3 roadWorld;
      uniform sampler2D roadMirror;
      uniform mat4 roadProjection;
      uniform float roadWet;
      ${surfaceNoise}
      ` + shader.fragmentShader.replace('#include <opaque_fragment>', `
        if (roadWet > .5) {
          vec2 p = roadWorld.xz;
          float moisture = .68*surfaceNoise(p*.68) + .32*surfaceNoise(p*2.3);
          float pool = smoothstep(.30, .65, moisture);
          vec4 q = roadProjection * vec4(roadWorld, 1.);
          vec2 uv = q.xy / q.w;
          vec2 ripple = vec2(surfaceNoise(p*vec2(7.,13.)), surfaceNoise(p*vec2(13.,6.))) - .5;
          uv += ripple * mix(.009, .002, pool);
          vec2 blur = vec2(.001, .0025) * (1.4 - pool);
          vec3 reflected = .4*texture2D(roadMirror, uv).rgb
                         + .2*texture2D(roadMirror, uv+blur).rgb
                         + .2*texture2D(roadMirror, uv-blur).rgb
                         + .2*texture2D(roadMirror, uv+vec2(blur.x,-blur.y)).rgb;
          float nDotV = clamp(normalize(cameraPosition - roadWorld).y, 0., 1.);
          float fresnel = .0204 + .9796 * pow(1.-nDotV, 5.);
          outgoingLight = mix(outgoingLight * mix(.86, .56, pool), reflected, fresnel * pool);
        }
        #include <opaque_fragment>`);
  };
}

function mountBillboard(street, boardName, map, width, height, y, z, back, front) {
  const board = street.getObjectByName(boardName);
  if (!board) return;
  map.colorSpace = T.SRGBColorSpace;
  const material = new T.MeshStandardMaterial({
    map, emissive: 0xfff4e8, emissiveMap: map, emissiveIntensity: 1.05, roughness: .58,
  });
  const panel = new T.PlaneGeometry(width, height);
  // The two printed faces sit just inside the sign frame and read correctly in either direction.
  for (const [x, direction] of [[back, -1], [front, 1]]) {
    const face = new T.Mesh(panel, material);
    face.position.set(x + direction * .004, y, z);
    face.rotation.y = direction * Math.PI / 2;
    board.add(face);
  }
}

// Join small static props by material within a street block. The GPU can draw the
// block once and still cull it when the camera turns down another street.
function joinStreetParts(parts) {
  const template = parts[0].geometry;
  const vertices = parts.reduce((total, part) => total + part.geometry.attributes.position.count, 0);
  const indices = parts.reduce((total, part) => total + part.geometry.index.count, 0);
  const geometry = new T.BufferGeometry();
  for (const [name, attribute] of Object.entries(template.attributes)) {
    geometry.setAttribute(name, new T.BufferAttribute(new Float32Array(vertices * attribute.itemSize), attribute.itemSize));
  }
  const index = vertices > 65535 ? new Uint32Array(indices) : new Uint16Array(indices);
  const vector = new T.Vector3(), normalMatrix = new T.Matrix3(), output = geometry.attributes;
  let vertex = 0, offset = 0;
  for (const part of parts) {
    const {attributes, index: source} = part.geometry, matrix = part.matrixWorld;
    const mirrored = matrix.determinant() < 0;
    normalMatrix.getNormalMatrix(matrix);
    for (let i = 0; i < attributes.position.count; i++, vertex++) {
      vector.fromBufferAttribute(attributes.position,i).applyMatrix4(matrix);
      output.position.setXYZ(vertex,vector.x,vector.y,vector.z);
      vector.fromBufferAttribute(attributes.normal,i).applyNormalMatrix(normalMatrix);
      output.normal.setXYZ(vertex,vector.x,vector.y,vector.z);
      output.uv.setXY(vertex,attributes.uv.getX(i),attributes.uv.getY(i));
      if (attributes.tangent) {
        vector.fromBufferAttribute(attributes.tangent,i).transformDirection(matrix);
        output.tangent.setXYZW(vertex,vector.x,vector.y,vector.z,attributes.tangent.getW(i)*(mirrored ? -1 : 1));
      }
    }
    const base = vertex - attributes.position.count;
    for (let i = 0; i < source.count; i += 3) {
      index[offset++] = base + source.getX(i);
      index[offset++] = base + source.getX(i + (mirrored ? 2 : 1));
      index[offset++] = base + source.getX(i + (mirrored ? 1 : 2));
    }
  }
  geometry.setIndex(new T.BufferAttribute(index, 1));
  geometry.computeBoundingSphere();
  return new T.Mesh(geometry, parts[0].material);
}

function instanceStreet(street) {
  const groups = new Map(), position = new T.Vector3();
  street.updateMatrixWorld(true);
  street.traverse(mesh => {
    if (!mesh.isMesh || mesh.children.length || mesh.material.transparent || mesh.renderOrder) return;
    const {attributes,index} = mesh.geometry;
    const join = index && attributes.position.count <= 512 && attributes.normal && attributes.uv &&
      Object.keys(attributes).every(name => ['position','normal','tangent','uv'].includes(name));
    if (!join && mesh.matrixWorld.determinant() <= 0) return;
    position.setFromMatrixPosition(mesh.matrixWorld);
    const type = join ? 'static-' + !!attributes.tangent : mesh.geometry.id;
    const key = [type,mesh.material.id,Math.floor(position.x/28),Math.floor(position.z/28)].join('/');
    if (!groups.has(key)) groups.set(key,{join,parts:[]});
    groups.get(key).parts.push(mesh);
  });
  for (const {join,parts} of groups.values()) {
    if (parts.length < 2) continue;
    const first = parts[0];
    const batch = join ? joinStreetParts(parts) : new T.InstancedMesh(first.geometry,first.material,parts.length);
    if (!join) {
      parts.forEach((part,i) => batch.setMatrixAt(i,part.matrixWorld));
      batch.computeBoundingSphere();
    }
    batch.castShadow = first.castShadow;
    batch.receiveShadow = first.receiveShadow;
    street.add(batch);
    for (const part of parts) part.removeFromParent();
  }
  street.updateMatrixWorld(true);
  street.traverse(node => { node.matrixAutoUpdate=false; node.matrixWorldAutoUpdate=false; });
}

// Upgrade the textures in place so the opening and finished street use the same materials.
async function refineSurfaces(parser, baseURL, renderer, surfacePacks=parser.json.extras.surfacePacks) {
  const pending = [...surfacePacks], retried = new Set();
  const packs = pending.values();
  let complete = true;
  async function loadNext() {
    for (const pack of packs) {
      try {
        const response = await fetch(new URL(pack.uri,baseURL), {priority:'low'});
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const blob = await response.blob();
        for (const [index,offset,length] of pack.textures) {
          const texture = await parser.getDependency('texture',index);
          const part=length===undefined ? blob : blob.slice(offset,offset+length,'image/webp');
          let image;
          if(typeof createImageBitmap==='function'){
            image=await createImageBitmap(part,{imageOrientation:texture.flipY?'flipY':'none',colorSpaceConversion:'none',premultiplyAlpha:'none'});
          }else{
            const url=URL.createObjectURL(part);
            try{image=new Image();image.src=url;await image.decode();}
            finally{URL.revokeObjectURL(url);}
          }
          await new Promise(requestAnimationFrame);
          texture.dispose();
          texture.image=image;
          texture.needsUpdate=true;
          renderer.initTexture(texture);
        }
      } catch (error) {
        if (!retried.has(pack)) {
          retried.add(pack);
          pending.push(pack);
          continue;
        }
        complete = false;
        console.warn('Street surface detail unavailable',pack.uri,error);
      }
    }
  }
  await Promise.all([loadNext(),loadNext()]);
  return complete;
}

async function openingRadiance(baseURL) {
  const url=new URL('crossing-light-opening.webp',baseURL);
  const image=streetBoot?.images ? await streetBoot.images.decode(url) :
    await createImageBitmap(await (await streetResponse(url)).blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'});
  const canvas=typeof OffscreenCanvas==='function' ? new OffscreenCanvas(image.width,image.height) : document.createElement('canvas');
  canvas.width=image.width;canvas.height=image.height;
  const context=canvas.getContext('2d',{willReadFrequently:true});
  context.drawImage(image,0,0);image.close();
  const bytes = context.getImageData(0,0,canvas.width,canvas.height).data;
  const lut = Uint16Array.from({length:256},(_,i) => T.DataUtils.toHalfFloat((2**(i*18/255)-1)/512));
  const data = new Uint16Array(bytes.length);
  for (let i = 0; i < data.length; i += 4) {
    data[i] = lut[bytes[i]];
    data[i+1] = lut[bytes[i+1]];
    data[i+2] = lut[bytes[i+2]];
    data[i+3] = 0x3c00;
  }
  return data;
}

function decodeRadiance(buffer) {
  const count = 384*512, bytes = new Uint8Array(buffer);
  if (bytes.length !== count*4) return null;
  for (let row=0;row<bytes.length;row+=384) {
    for (let i=row+1;i<row+384;i++) bytes[i]+=bytes[i-1];
  }
  const data = new Uint16Array(count*4);
  for(let i=0;i<count;i++) {
    const scale = 2**(bytes[3*count+i]-72);
    for(let c=0;c<3;c++) data[4*i+c]=T.DataUtils.toHalfFloat(bytes[c*count+i]*scale);
    data[4*i+3]=0x3c00;
  }
  return data;
}

function compileMaterials(renderer,scene,camera) {
  const variants=new Set(),samples=new T.Group();
  scene.traverseVisible(node=>{
    if(!node.isMesh)return;
    const shape=node.geometry;
    const key=[node.material.id,!!node.isInstancedMesh,!!node.isSkinnedMesh,!!shape.attributes.tangent,
      !!shape.attributes.color,Object.keys(shape.morphAttributes).join(',')].join('/');
    if(variants.has(key))return;
    variants.add(key);
    // compileAsync reads these meshes and the original scene's lights. They keep their parents.
    samples.children.push(node);
  });
  return renderer.compileAsync(samples,camera,scene);
}

export async function mountStreet(canvas, stage, compact = false, saveData = false, display = null) {
  const boot = stage && !compact && streetBoot;
  if (boot && canvas!==boot.canvas) {
    for (const attr of canvas.attributes) boot.canvas.setAttribute(attr.name,attr.value);
    canvas.replaceWith(boot.canvas);
    canvas = boot.canvas;
  }
  const doc=globalThis.document;
  const width=()=>display ? display.width : canvas.clientWidth;
  const height=()=>display ? display.height : canvas.clientHeight;
  const pixelDensity=()=>display ? display.density : devicePixelRatio;
  const hidden=()=>display ? display.hidden : doc.hidden;
  const balanced=!compact && (display?.balanced ?? globalThis.streetBalanced);
  const pixelBudget=compact ? 320000 : balanced ? 540000 : 1450000;
  const densityLimit=compact ? 1 : balanced ? 1.3 : 1.5;
  const resolution=(w,h)=>Math.min(pixelDensity(),densityLimit,Math.sqrt(pixelBudget/(w*h)));
  function sceneVisible(value){
    if(display)display.send('visible',value);
    else stage?.classList.toggle('scene-ready',value);
  }
  // Three can silently fall back to WebGL 1, where the street shaders fail
  // to link. Keep the artwork visible instead of presenting a blank canvas.
  const context=boot?.gl || canvas.getContext('webgl2',{alpha:true,depth:true,stencil:true,antialias:false});
  if(!context)throw new Error('WebGL 2 unavailable');
  const renderer=new T.WebGLRenderer({canvas,context,antialias:false});
  if(boot)renderer.capabilities.getMaxAnisotropy=()=>boot.maxAnisotropy;
  renderer.debug.checkShaderErrors = false;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.shadowMap.enabled = !compact;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const world = new T.Scene();
  const camera = new T.PerspectiveCamera(60, 1, .08, 550);
  const streetLoader = sceneLoader().setMeshoptDecoder(MeshoptDecoder).register(packedGeometry);
  const streetFile = compact ? 'crossing-compact.glb' : 'crossing.gltf';
  const streetURL = new URL('../models/hong-kong-street/Maps/' + streetFile, import.meta.url);
  const hdr = renderer.capabilities.isWebGL2 && renderer.extensions.has('EXT_color_buffer_float');
  const packed = !compact && 'DecompressionStream' in globalThis;
  const loadStreet = () => streetLoader.loadAsync(streetURL.href);
  const billboardMaps = Promise.allSettled(['parallel-phantasia','angela-pang-growth'].map(project => {
    const url = new URL(`../models/hong-kong-street/textures/billboard-${project}.webp`, import.meta.url);
    return sceneTexture(url);
  }));
  const portraitScene = stage ? new T.Scene() : null;
  const targetType = hdr ? T.HalfFloatType : T.UnsignedByteType;
  const weather=compact ? null : streetWeather(renderer,world,camera,targetType,portraitScene);
  // Create the same HDR targets and run the post shaders while the models travel.
  // The canvas stays covered until the street and performer have both been drawn.
  const prime=boot?.programs?.then(prepared=>{
    if(!prepared || !weather)return;
    renderer.takeLinkedProgram=prepared.take;
    const w=width(),h=height();
    if(!w || !h)return;
    renderer.setDrawingBufferSize(w,h,resolution(w,h));
    weather.capture(false);weather.draw(0,false);renderer.getContext().flush();
  });
  function depthTexture(image){
    const texture=new T.Texture(image);
    texture.flipY=false;texture.generateMipmaps=false;
    texture.magFilter=texture.minFilter=T.NearestFilter;
    texture.needsUpdate=true;
    renderer.initTexture(texture);
    return texture;
  }
  const roofDepthReady=boot?.images?.roofDepth?.then(image=>image && depthTexture(image));
  const softwareShadows=boot?.images?.streetShadows?.then(images=>images?.map(depthTexture));
  const operatorReady = stage ? streetOperator(stage,world,compact,portraitScene,key=>{
    if(display)display.send('equipment',key);else stage.dataset.equipmentReady=key;
  }) : Promise.resolve(null);
  if(boot)operatorReady.then(operator=>{
    const textures=new Set();
    operator.scene.traverseVisible(node=>{
      if(node.isMesh)for(const value of Object.values(node.material))if(value?.isTexture)textures.add(value);
    });
    for(const texture of textures)renderer.initTexture(texture);
  }).catch(()=>{});
  operatorReady.catch(()=>{}); // Observe early failures while the street is being prepared.
  const lampGlass = new T.MeshStandardMaterial({
    name: 'Street lamp lens', color: 0xffefdc, emissive: 0xffd1a0, emissiveIntensity: 7, roughness: .28,
  });
  const originalStreet=()=>packed ? sceneBuffer(new URL('street-v8-start.glb.gz',streetURL))
    .then(bytes=>streetLoader.parseAsync(bytes,new URL('.',streetURL).href)).catch(loadStreet) : loadStreet();
  const surfaces=boot?.surfaces?.then(async data=>{
    if(!data)throw Error('Street surface preparation failed');
    const loader=sceneLoader().register(parser=>preparedAsset(parser,data));
    const file=await loader.parseAsync(data.glb,new URL('.',streetURL).href);
    await file.parser.getDependencies('material');
    // Populate texture storage while the character and street batches are preparing.
    for (const texture of await file.parser.getDependencies('texture')) if(texture)renderer.initTexture(texture);
    return file;
  });
  const streetReady=surfaces ? Promise.all([boot.layout,surfaces,billboardMaps])
    .then(([layout,file,maps])=>layout ? streetFromLayout(layout,file,maps,lampGlass) : originalStreet())
    .catch(error=>{console.warn('Using original street geometry',error);return originalStreet();}) : originalStreet();
  const [sky, streetFileData, lightData, roofDepth, shadowMaps] = await Promise.all([
    nightSky(compact, stage),
    streetReady,
    packed && stage && hdr ? openingRadiance(streetURL).catch(()=>null) : null,
    roofDepthReady,softwareShadows,
  ]);

  let openingGeometry=!!streetFileData.continuation;
  const {scene:street, parser} = streetFileData;
  sky.position.set(193, 0, -30);
  world.add(sky);
  world.fog = new T.FogExp2(0x273045, .006);
  const moon = new T.DirectionalLight(0xb9d0ff, .19);
  moon.target.position.copy(sky.position);
  moon.position.copy(sky.position).add(new T.Vector3(-38, 61, -29));
  moon.castShadow = true;
  Object.assign(moon.shadow.camera, { left: -56, right: 56, top: 57, bottom: -57, near: 1, far: 167 });
  moon.shadow.camera.updateProjectionMatrix();
  moon.shadow.mapSize.setScalar(Math.min(2048, renderer.capabilities.maxTextureSize));
  moon.shadow.normalBias = .025;
  moon.shadow.bias = -.00013;
  world.add(moon, moon.target, new T.HemisphereLight(0xabc4f3, 0x976652, .16));
  shopLighting(world);

  const mirror = new Reflector(new T.PlaneGeometry(1, 1), { multisample: 0, clipBias: .0002 });
  mirror.position.set(193, -.099, -30);
  mirror.rotation.x = -Math.PI / 2;
  mirror.updateMatrixWorld();
  const inversePlane = mirror.matrixWorld.clone().invert();
  const mirrorTarget = mirror.getRenderTarget();
  mirrorTarget.texture.type = targetType;
  const uniforms = {
    roadWet: { value: 0 }, roadMirror: { value: null }, roadProjection: { value: new T.Matrix4() },
  };
  const materials = new Set();
  street.updateMatrixWorld(true);
  function addLamp(head) {
    const lamp = new T.SpotLight(0xffcc93, 235, 24, 1.15, .8);
    lamp.position.copy(head);

    lamp.target.position.copy(head);
    lamp.target.position.y -= 6;
    // The junction light casts the foreground railings and phone booth onto the pavement.
    lamp.castShadow = head.distanceToSquared(new T.Vector3(195, 5.8, -12)) < 9;
    lamp.shadow.bias = -.0006;
    world.add(lamp, lamp.target);
  }
  for (const position of streetFileData.lights || []) addLamp(new T.Vector3(...position));
  street.traverse(node => {
    if (!node.isMesh) return;
    node.castShadow = !node.material.transparent;
    node.receiveShadow = true;
    if (node.parent.name.startsWith('SM_Lamppost') && node.material.name === 'M_Glass_Fade') {
      node.material = lampGlass;
      const head = new T.Box3().setFromObject(node).getCenter(new T.Vector3());
      head.y-=.1;
      addLamp(head);
    }
    materials.add(node.material);
  });
  const neutralMap = new T.DataTexture(new Uint8Array([255,255,255,255]),1,1);
  neutralMap.needsUpdate = true;
  for (const mat of materials) {
    const road = !compact && (mat.name === 'MI_Road_Track' || mat.name === 'MI_Road_Angle');
    const wall = !compact && /^MI_Wall_(?:Tiles_)?\d+$/.test(mat.name);
    const windows = mat.name === 'MI_Windows_01' || mat.name === 'MI_Windows_02';
    const sharedMaps = !compact && !road;
    if (road) wetAsphalt(mat, uniforms);
    if (mat.name === 'MI_Advertising_Signboard' || mat.name === 'MI_Sign_Facade') {
      mat.emissiveMap = mat.map;
      mat.emissive.set(0xffe8d5);
      mat.emissiveIntensity = 1.7;
    }
    if (sharedMaps || wall || windows) streetSurface(mat, sharedMaps ? neutralMap : null, wall, windows);
    if (mat.map) mat.map.anisotropy = Math.min(compact || balanced ? 2 : 8, renderer.capabilities.getMaxAnisotropy());
  }

  // Target individual props so duplicate signs elsewhere keep their original artwork.
  const boards = [
    ['SM_Advertising_Signboard_06', 2.23, 1.36, .685, 1.839, -.105, .092],
    ['SM_Advertising_Signboard_01', 2.54, .684, .517, 1.95, -.155, .042],
  ];
  if (!streetFileData.lights) (await billboardMaps).forEach((result,i) => {
    if (result.status === 'rejected') return console.warn('Street billboard unavailable',result.reason);
    const [name,...placement] = boards[i];
    mountBillboard(street,name,result.value,...placement);
  });

  // The lobby cameras share one capture point. Its HDR probe stores incident
  // light only. The camera, lights, performer and wet-road reflection still render live.
  let pmrem, captureTarget, probe, skyMap;
  const probeWidth = 384, probeHeight = 512;
  const fixedLight = lightData?.byteLength === probeWidth*probeHeight*4*Uint16Array.BYTES_PER_ELEMENT
    ? new T.DataTexture(lightData,probeWidth,probeHeight,T.RGBAFormat,T.HalfFloatType)
    : null;
  if (fixedLight) {
    fixedLight.mapping = T.CubeUVReflectionMapping;
    fixedLight.colorSpace = T.LinearSRGBColorSpace;
    fixedLight.minFilter = fixedLight.magFilter = T.LinearFilter;
    fixedLight.needsUpdate = true;
    world.environment = portraitScene.environment = fixedLight;
  } else {
    pmrem = new T.PMREMGenerator(renderer);
    captureTarget = new T.WebGLCubeRenderTarget(compact ? 64 : 128, {type:targetType});
    probe = new T.CubeCamera(.18,550,captureTarget);
    probe.position.copy(sky.position);
    probe.update(renderer,world);
    skyMap = pmrem.fromCubemap(captureTarget.texture);
  }
  world.add(street);
  renderer.shadowMap.needsUpdate = true;

  const view = doc?.querySelector('#view'), wet = doc?.querySelector('#wet');
  const motion = doc?.querySelector('#motion'), pause = stage?.querySelector?.('[data-pause]');
  const practicals = world.children.filter(light => light.isSpotLight || light.isPointLight);
  const shadowLights=[moon,...practicals.filter(light=>light.castShadow)];
  const uploadedShadows=shadowMaps && shadowLights.length===shadowMaps.length && renderer.capabilities.maxTextureSize>=2048;
  if(uploadedShadows){
    shadowLights.forEach((light,i)=>{
      light.updateWorldMatrix(true,false);light.target.updateWorldMatrix(true,false);
      light.shadow.updateMatrices(light);
      const texture=shadowMaps[i];
      light.shadow.map=new T.WebGLRenderTarget(texture.image.width,texture.image.height);
      light.shadow.map.texture=texture;
    });
    renderer.shadowMap.needsUpdate=false;
  }
  weather?.configure(sky,practicals,streetFileData.flares,roofDepth);
  if (!streetFileData.lights) instanceStreet(street);
  else street.traverse(node=>{node.matrixWorldAutoUpdate=false;});
  weather?.restore();
  const [operator,preparedPrograms]=await Promise.all([operatorReady,boot?.programs,prime]);
  if(preparedPrograms)renderer.takeLinkedProgram=preparedPrograms.take;
  if (fixedLight && !preparedPrograms && renderer.extensions.has('KHR_parallel_shader_compile')) {
    // Queue both scenes' actual offscreen shader variants before the first draw
    // would synchronously wait on each new material's program.
    renderer.setRenderTarget(mirrorTarget);
    try {
      await Promise.all([compileMaterials(renderer,world,camera),compileMaterials(renderer,operator.scene,camera)]);
      for (const program of renderer.info.programs) { program.getUniforms(); program.getAttributes(); }
    } finally {
      renderer.setRenderTarget(null);
    }
  }
  const reduced = display?.reduced || matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !reduced.matches && !saveData, lost = false, seconds = 1.7, previousTime = 0, animation = 0;
  let materialsReady = false;
  let dirty = false, localMap, queued = 0, renderScale = 1, slowFrames=0, lastMirror=0;
  if (operator) world.onAfterRender = (r, scene, reflectedCamera) => {
    if (reflectedCamera !== mirror.camera) return;
    r.autoClear = false;
    r.render(operator.scene, reflectedCamera);
    r.autoClear = true;
  };
  function capture(reflect=true) {
    if (compact) return;
    uniforms.roadWet.value = 0;
    uniforms.roadMirror.value = null;
    if (!wet || wet.checked) {
      if(reflect)mirror.onBeforeRender(renderer, world, camera);
      uniforms.roadProjection.value.multiplyMatrices(mirror.material.uniforms.textureMatrix.value, inversePlane);
      uniforms.roadMirror.value = mirrorTarget.texture;
      uniforms.roadWet.value = 1;
    }
    weather.capture();
  }
  function drawFrame() {
    if (weather) return weather.draw(seconds);
    renderer.render(world,camera);
    renderer.autoClear = false;
    if (operator) renderer.render(operator.scene,camera);
    renderer.autoClear = true;
  }
  let lastFogTime=seconds;
  function frameShot() {
    if (operator) {
      // Keep the crossing visible behind the subject as the inspection camera moves in.
      const density=stage.dataset.open==='discipline' ? .046 : .006;
      world.fog.density=playing ? T.MathUtils.damp(world.fog.density,density,6,Math.max(0,seconds-lastFogTime)) : density;
      lastFogTime=seconds;
      return operator.framing(camera,width(),height(),!playing,openingGeometry);
    }
    const [eye, aim, fov] = views[view.selectedIndex];
    camera.position.set(...eye); camera.lookAt(...aim); camera.fov = fov;
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    return false;
  }
  function drawView() {
    queued = 0;
    dirty = false;
    const w = width(), h = height();
    if (lost || !w || !h) return;
    const ratio = renderScale*resolution(w,h);
    if (renderer.getPixelRatio() !== ratio || canvas.width !== Math.floor(w*ratio) || canvas.height !== Math.floor(h*ratio)) {
      renderer.setDrawingBufferSize(w,h,ratio);
    }
    camera.aspect = w/h;
    const scale = balanced ? Math.min(.36, 380/Math.max(w,h))*renderScale : Math.min(.5, 720/Math.max(w,h));
    if (!compact) mirrorTarget.setSize(Math.max(1,Math.round(w*scale)),Math.max(1,Math.round(h*scale)));
    operator?.pose(seconds,0,!playing);
    frameShot();
    uniforms.roadWet.value = 0;
    uniforms.roadMirror.value = null;
    // All lobby shots share the same crossing and its lighting probe.
    if (compact) {
      world.environment = skyMap.texture;
      if (operator) operator.scene.environment = skyMap.texture;
    } else if (!fixedLight && (!stage || !localMap)) {
      world.environment = skyMap.texture;
      if (stage) probe.position.set(191.6,1.02,-3);
      else probe.position.copy(camera.position);
      probe.update(renderer,world);
      localMap = pmrem.fromCubemap(captureTarget.texture,localMap);
      world.environment = localMap.texture;
      if (operator) operator.scene.environment = localMap.texture;
    }
    capture();
    drawFrame();
    if(stage && materialsReady){
      if(display)display.materialsReady();else stage.dataset.materialsReady='';
    }
  }
  function queueView() {
    dirty = true;
    if (!playing && !queued && !lost && !hidden()) queued = requestAnimationFrame(drawView);
  }
  const touch = display ? display.touch : matchMedia('(pointer: coarse), (max-width: 760px)').matches;
  const frameInterval = 1000 / (compact || balanced || touch ? 30 : 60);
  let nextFrame = 0, waitingForFirstFrame=true;
  function animate(now) {
    if(now + .5 < nextFrame){
      animation=requestAnimationFrame(animate);
      return;
    }
    // Keep the deadline on the display clock, including 90, 120 and 144 Hz screens.
    nextFrame += Math.max(1,Math.floor((now + .5 - nextFrame)/frameInterval) + 1)*frameInterval;
    const elapsed = Math.max(0,(now-previousTime)/1000);
    previousTime=now;
    // Bound the step after a shader compile or stalled frame.
    const dt=Math.min(elapsed,.065);
    seconds+=dt;
    if (dirty) {
      drawView();
    } else {
      const revealed=operator?.pose(seconds,dt,false);
      const moved=operator && frameShot();
      if(moved || revealed){
        const reflect=revealed || now-lastMirror>=95;
        capture(reflect);
        if(reflect)lastMirror=now;
      }
      drawFrame();
    }
    // Ignore isolated stalls. Resize the GPU buffers only after sustained missed frames.
    slowFrames=elapsed>.046 ? slowFrames+1 : Math.max(0,slowFrames-1);
    const floor=compact ? .55 : .7;
    if((compact || balanced) && slowFrames>=20 && renderScale>floor){
      renderScale=Math.max(floor,renderScale-.15);slowFrames=0;queueView();
    }
    animation = requestAnimationFrame(animate);
  }
  function updatePlayback() {
    cancelAnimationFrame(animation);
    cancelAnimationFrame(queued);
    queued = 0;
    if(display)display.playback(playing,lost);
    if (motion) motion.checked = playing;
    if (pause) {
      stage.toggleAttribute('data-motion-paused',!playing);
      const zh = document.documentElement.lang.startsWith('zh');
      pause.disabled = lost;
      pause.setAttribute('aria-pressed',String(!playing));
      pause.textContent = playing ? (zh ? '暫停動態' : 'Pause motion') : (zh ? '播放動態' : 'Resume motion');
    }
    if (waitingForFirstFrame)return;
    if (!lost && playing && !hidden()) {
      nextFrame = previousTime = performance.now();
      animation = requestAnimationFrame(animate);
    } else if (dirty) queueView();
  }
  function setPlaying(value) {
    playing = value; updatePlayback(); queueView();
  }
  motion?.addEventListener('change', () => setPlaying(motion.checked));
  pause?.addEventListener('click', () => setPlaying(!playing));
  reduced.addEventListener('change', () => setPlaying(!reduced.matches && !saveData));
  (display || doc).addEventListener('visibilitychange',updatePlayback);
  display?.addEventListener('pause',()=>setPlaying(!playing));
  for (const event of ['recordchange','posechange','skilllevelup']) stage?.addEventListener(event,queueView);
  view?.addEventListener('change',queueView);
  wet?.addEventListener('change',queueView);
  (display || window).addEventListener('resize',queueView);
  canvas.addEventListener('webglcontextlost',event => {
    event.preventDefault(); lost = true; sceneVisible(false); updatePlayback();
  });
  canvas.addEventListener('webglcontextrestored',() => {
    lost = false;
    if (fixedLight) {
      fixedLight.needsUpdate = true;
    } else {
      world.remove(street);
      probe.position.copy(sky.position);
      probe.update(renderer, world);
      pmrem.fromCubemap(captureTarget.texture,skyMap);
      world.add(street);
    }
    localMap?.dispose();
    localMap = null;
    weather?.restore();
    renderer.shadowMap.needsUpdate = !uploadedShadows;
    drawView(); sceneVisible(true); updatePlayback();
  });
  drawView();
  renderer.debug.checkShaderErrors = true;
  delete renderer.takeLinkedProgram;
  preparedPrograms?.dispose();
  // Let the first complete draw reach the compositor before queuing another
  // reflection, animation tick, or full-resolution texture upload on this GPU.
  updatePlayback();
  if(!display)sceneVisible(true);
  const gl=renderer.getContext();
  if(display){
    const pixel=new Uint8Array(4);
    gl.readPixels(gl.drawingBufferWidth>>1,gl.drawingBufferHeight>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
    display.send('firstFrame',Array.from(pixel));
  }
  const fence=gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
  if (fence) {
    gl.flush();
    await new Promise(resolve=>{
      function check(){
        if(gl.isContextLost() || gl.clientWaitSync(fence,0,0)!==gl.TIMEOUT_EXPIRED)resolve();
        else setTimeout(check,6);
      }
      check();
    });
    gl.deleteSync(fence);
  }
  waitingForFirstFrame=false;
  updatePlayback();
  if(operator && !compact && renderer.extensions.has('KHR_parallel_shader_compile')){
    // These zero-power fixtures change the street and skin shader variants when
    // the first kit appears. Link those variants after the opening reaches the GPU.
    const warmEquipment=()=>{
      if(lost || stage.dataset.skill || hidden())return;
      const lights=operator.rigs.flat(),previousTarget=renderer.getRenderTarget();
      for(const lamp of lights)lamp.visible=true;
      try{
        renderer.setRenderTarget(mirrorTarget);
        Promise.all([compileMaterials(renderer,world,camera),compileMaterials(renderer,operator.scene,camera)])
          .catch(error=>console.warn('Equipment lighting warmup unavailable',error));
      }finally{
        renderer.setRenderTarget(previousTarget);
        for(const lamp of lights)lamp.visible=false;
      }
    };
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if(typeof requestIdleCallback==='function')requestIdleCallback(warmEquipment,{timeout:1200});
      else setTimeout(warmEquipment,80);
    }));
  }
  if (!compact) {
    // Give the browser a paint before competing with the opening frame for decode time.
    requestAnimationFrame(() => requestAnimationFrame(async () => {
      const refinements=[];
      if(openingGeometry){
        async function install(layout){
          await streetFileData.installGeometry(layout,playing && !hidden());
          streetFileData.entryPacket=null;
          openingGeometry=false;
          // The opening meshes contain every caster needed by both static shadow maps.
          if(!playing)queueView();
          return true;
        }
        try{
          const tail=new URL(streetFileData.continuation,streetURL);
          await install(await finishStreet(streetFileData.entryPacket,tail));
        }catch(error){
          console.warn('Street continuation unavailable',error);
          const full=new URL('street-layout-v1.bin.gz',streetURL);
          async function recover(){
            let delay=1000;
            for(;;){
              try{return await install(await finishStreet(null,full));}
              catch{
                await new Promise(resolve=>setTimeout(resolve,delay));
                delay=Math.min(30000,delay*2);
              }
            }
          }
          refinements.push(recover());
        }
      }
      // The opening atlas already covers the whole street. On phones leave it in
      // place instead of downloading and uploading 20 full-size texture packs.
      if (!balanced) refinements.push(refineSurfaces(parser,streetURL,renderer));
      if (fixedLight && !saveData) refinements.push(sceneBuffer(new URL('crossing-radiance.gz',streetURL)).then(buffer => {
        const radiance = decodeRadiance(buffer);
        if (!radiance) throw new Error('Invalid crossing probe dimensions');
        fixedLight.image.data = radiance;
        fixedLight.needsUpdate = true;
        return true;
      }).catch(error => {
        console.warn('Full-detail lighting unavailable',error);
        return false;
      }));
      if (stage && !balanced) refinements.push(panoramaTexture('shanghai-bund-night.webp').then(full => {
        const uniform = sky.material.uniforms.panorama;
        uniform.value.dispose();
        uniform.value = full;
        return true;
      }).catch(error => {
        console.warn('Full-resolution sky unavailable', error);
        return false;
      }));
      if (operator && !balanced && !saveData) {
        refinements.push(refineSurfaces(operator.portraitParser,new URL('../models/',import.meta.url),renderer));
      }
      materialsReady = (await Promise.all(refinements)).every(Boolean);
      localMap?.dispose();
      localMap = null;
      queueView();
    }));
  }
  if (!stage) {
    document.querySelector('fieldset').disabled = false;
    document.querySelector('#status').hidden = true;
  }
}
