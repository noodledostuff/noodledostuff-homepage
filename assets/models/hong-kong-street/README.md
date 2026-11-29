# Hong Kong Street for Three.js

Open the [street material preview](preview.html) over HTTP to compare four night views and switch between dry and wet asphalt. Use **Animate rain** to pause the streaks on a frame. Rain starts paused when the browser requests reduced motion.

The preview uses a locally encoded night panorama for the sky and reflection probes. Greg Zaal photographed the Shanghai Bund panorama, used here as a city backdrop under CC0. [Poly Haven source](https://polyhaven.com/a/shanghai_bund)

The high-detail lobby downloads the scene graph and opening textures in `Maps/street-v8-start.glb.gz` alongside the full street geometry in `Maps/street-v6-geometry.bin.gz`. The portrait uses the same split. Facial shapes for the opening performances arrive with the mesh. The other shapes load after the first draw, or before a discipline performance when opening directly to a selection. After the first draw the renderer restores the original street and portrait textures and the 4096 px panorama. The standalone `Maps/crossing.gltf` remains available to clients without gzip decompression. The opening uses a log-encoded WebP of the lighting probe and upgrades it after the first draw. The 384 x 512 CubeUV light probe in `Maps/crossing-radiance.gz` stores RGB mantissas and a shared exponent with row deltas. The material preview computes its own probe for each camera position. The compact lobby uses `Maps/crossing-compact.glb` with embedded colour, emission and window-mask textures up to 384 px and fewer distant props. Both versions use meshoptimizer compression.

Colour and emissive maps are capped at 1024 px on the longest side. Normal and packed material maps are capped at 512 px. ORM maps store ambient occlusion in red, roughness in green and metallic in blue.
