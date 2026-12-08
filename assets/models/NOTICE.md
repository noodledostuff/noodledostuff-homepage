# Portfolio assets

The discipline GLBs in `equipment/` combine portfolio-authored assemblies with the models credited below. Their monitor textures incorporate the existing Parallel Phantasia and LED-stage portfolio photographs.

The portfolio uses `portrait-operator.glb`, with a user-supplied portrait likeness, modeled eyewear, an MPFB/MakeHuman body, MakeHuman’s CC0 `male_casualsuit06` and `shoes05` clothing, and retargeted body motion from the supplied Character Conversation library (Pedestrian Conversations MoCap Pack 1, Low Key, Gesturing to Side A Right, and Listening). The discipline performances adapt `TakePicture_CAMERA`, `TakePicture_Phone` and `CellPhone_TALKING_02` from the supplied Pedestrians pack, and `Convo_10_Big_Idea_Loop` and `Convo_08_Directions_A_Left_Loop` from the supplied Character Conversation pack. The grip corrections and facial animation were authored for the portrait. The runtime portrait retains the full topology, eight clips and 51 facial shapes with quantized vertex data. The uncompressed-download fallback uses the original GLB. Geometry compression uses the bundled MIT-licensed meshoptimizer decoder.

## Runtime libraries

The bundled loader combines Three.js r160 GLTFLoader and three-vrm 2.1.0. Their MIT licenses are provided in `assets/vendor/three/LICENSE` and `assets/vendor/three-vrm/LICENSE`.

Photography uses [Camera 01](https://polyhaven.com/a/Camera_01) from Poly Haven under [CC0](https://polyhaven.com/license). The handheld model uses the body and lens with resized PBR maps and an adapted grip.

The conversational head and neck movement is adapted from Carnegie Mellon Graphics Lab, subject 18, take 08, captured at 120 Hz and fitted as an additive idle track. The data used in this project was obtained from [mocap.cs.cmu.edu](https://mocap.cs.cmu.edu/search.php?subjectnumber=18).

The production radio uses Mint’s [Walkie-Talkie](https://mint.gg/free-3d-models/walkie-talkie), released under CC0. Its body, speaker grille and keypad use the source mesh and PBR textures. The handheld display adds a masked backlight. The editing monitor uses the housing, glass, hinge and connector geometry from the [Room Monitor Kit](https://3d.freegameui.net/en/models/room-monitor-kit), also released under CC0. The displayed frame and timeline come from the portfolio.

The Live events scene uses Innerscene’s [32-channel console and steel stand](https://www.innerscene.com/tools/library/3d-parts/mixing-console-32-channels-on-stand-96d641e7), released under CC0. Its meter material emits light in the scene. The portfolio adds original channel labels and level markings to the desk surface.

The Real-time 3D set uses three instances of the [LED Wall Panel Module](https://3dassets.dev/assets/live-music-venue-and-festival-stage-led-wall-panel-ec4dcd40) by 3D Assets (CC0). Its ground supports use the [steel base plate](https://3dassets.dev/assets/live-music-venue-and-festival-stage-ground-support-bas-c4711f51) and matching vertical tower from the same CC0 stage kit. The wall displays a tone-mapped horizon crop of the street’s Shanghai waterfront panorama with a camera-dependent projection.

The optional [fflate](https://github.com/101arrowz/fflate) 0.8.2 gzip decoder is distributed under the MIT license in `assets/vendor/fflate/LICENSE`.
