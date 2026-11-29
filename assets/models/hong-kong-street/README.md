# Hong Kong Street for Three.js

Open the [street material preview](preview.html) over HTTP to compare four night views and switch between dry and wet asphalt. Use **Animate rain** to pause the streaks on a frame. Rain starts paused when the browser requests reduced motion.

The preview uses a locally encoded night panorama for the sky and reflection probes. Greg Zaal photographed the Shanghai Bund panorama, used here as a city backdrop under CC0. [Poly Haven source](https://polyhaven.com/a/shanghai_bund)

The high-detail lobby opens with `Maps/crossing-opening.glb.gz`, which contains the full street mesh and opening texture mip levels. Its refinement table references byte ranges in the material and surface packs for the original WebP images. The standalone `Maps/crossing.gltf` is the fallback for clients without gzip decompression. The lobby’s `crossing-light.rgba16.gz` is the full-resolution 384 × 512 half-float CubeUV lighting probe sampled at the crossing. The material preview computes its own probe for each camera position. The compact lobby loads `Maps/crossing-compact.glb` with embedded colour, emission and window-mask textures up to 384 px and fewer distant props. Both models use meshoptimizer compression. The two portfolio billboards are loaded by the street renderer.

Colour and emissive maps are capped at 1024 px on the longest side. Normal and packed material maps are capped at 512 px. ORM maps store ambient occlusion in red, roughness in green and metallic in blue.
