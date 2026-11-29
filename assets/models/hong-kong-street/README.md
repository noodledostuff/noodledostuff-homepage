# Hong Kong Street for Three.js

Open the [street material preview](preview.html) over HTTP to compare four night views and switch between dry and wet asphalt. Use **Animate rain** to pause the streaks on a frame. Rain starts paused when the browser requests reduced motion.

The preview uses a locally encoded night panorama for the sky and reflection probes. Greg Zaal photographed the Shanghai Bund panorama, used here as a city backdrop under CC0. [Poly Haven source](https://polyhaven.com/a/shanghai_bund)

The high-detail lobby and material preview load `Maps/crossing.gltf`. It references losslessly compressed street geometry and grouped WebP images in the same directory. The initial material packs contain original colour and emission images, plus starting mip levels for larger surface maps. The surface packs restore the original WebP bytes after the first live frame. The manifest records each image’s pack, byte offset and length. The compact lobby loads `Maps/crossing-compact.glb` with embedded colour, emission and window-mask textures up to 384 px and fewer distant props. Both models use meshoptimizer compression. The two portfolio billboards are loaded by the street renderer.

Colour and emissive maps are capped at 1024 px on the longest side. Normal and packed material maps are capped at 512 px. ORM maps store ambient occlusion in red, roughness in green and metallic in blue.
