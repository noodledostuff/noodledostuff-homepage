# Portfolio assets

The twelve assemblies in `studio-equipment.glb` were modeled for the portfolio. Their monitor textures incorporate the existing Parallel Phantasia and LED-stage portfolio photographs.

The portfolio uses `portrait-operator.glb`, with a user-supplied portrait likeness, modeled eyewear, an MPFB/MakeHuman body, MakeHuman’s CC0 `male_casualsuit06` and `shoes05` clothing, and retargeted body motion from the supplied Character Conversation library (Pedestrian Conversations MoCap Pack 1, Low Key, Gesturing to Side A Right, and Listening). The discipline performances adapt `TakePicture_CAMERA`, `TakePicture_Phone` and `CellPhone_TALKING_02` from the supplied Pedestrians pack, and `Convo_10_Big_Idea_Loop` and `Convo_08_Directions_A_Left_Loop` from the supplied Character Conversation pack. The grip corrections and facial animation were authored for the portrait. The runtime portrait retains the full topology, eight clips and 51 facial shapes with quantized vertex data. The uncompressed-download fallback uses the original GLB. Geometry compression uses the bundled MIT-licensed meshoptimizer decoder.

## Runtime libraries

The bundled loader combines Three.js r160 GLTFLoader and three-vrm 2.1.0. Their MIT licenses are provided in `assets/vendor/three/LICENSE` and `assets/vendor/three-vrm/LICENSE`.
