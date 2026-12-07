import {GLTFLoader} from '../vendor/three-vrm/runtime.js';

export function sceneLoader(){
  const loader=new GLTFLoader();
  if(typeof Image==='undefined'){
    // GLTFLoader's WebP support probe uses an HTML image. Workers can decode
    // the actual image with ImageBitmapLoader and use glTF's fallback if needed.
    loader.register(parser=>({
      name:'EXT_texture_webp',
      loadTexture(index){
        const extension=parser.json.textures[index].extensions?.EXT_texture_webp;
        if(!extension)return null;
        return parser.loadTextureImage(index,extension.source,parser.textureLoader).catch(error=>{
          if(parser.json.extensionsRequired?.includes('EXT_texture_webp'))throw error;
          return parser.loadTexture(index);
        });
      },
    }));
  }
  return loader;
}
