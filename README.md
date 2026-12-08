# NoodleDoStuff Homepage

Static bilingual personal website for YU Kwan Yin Timothy.

## Pages

- English: `index.html`, `work.html`, `skillset.html`, `about.html`, `contact.html`, `links/`
- ZH-HK: `zh-hk/`

## Notes

The site is designed for GitHub Pages and uses relative URLs so it can be served from a project repository path.

## Main street lobby

Serve the checkout with `python -m http.server 8000` and open `http://localhost:8000/`. The homepage is a single-screen game lobby. Selected work opens the screen credits and production case studies. The other lobby commands lead to the skill tree and contact details with downloads. The creator badge opens the profile. Their existing English and Traditional Chinese URLs remain valid.

The opening camera follows a 72-second orbit, drifting through six compositions and accelerating between them. Framing is automatic. The eye hides the HUD and Settings controls motion and language. Desktop and mobile both render the crossing, performer and equipment in real-time WebGL. Both layouts default to the full portrait, rain, light shafts, shadows and wet-road reflections. The opening draws the performer, facial animation and portfolio billboards. It streams the original hair geometry after the first frame. The renderer loads street textures at their opening sizes and streams their original detail in the background. The crossing uses a stored HDR lighting probe, and full-resolution depth maps for static street shadows. Rain, wet-road reflections and the performer render live. Settings offers an optional lightweight 3D view and a motion control. Reduced-motion and data-saving preferences start with a paused 3D frame. The static artwork covers loading and WebGL failures.

Selecting a discipline opens a work panel at the same street crossing. Work, Technique and Equipment reframe the live performer and equipment. Portrait layouts keep the live scene between the discipline selector and the content sheet. The skill tree places six discipline nodes around the performer at the crossing. Its translucent inspector contains the tool types and all 54 tools. In portrait it moves below the character.

The operator stands at the crossing in the Hong Kong Street demo map. The night panorama and camera-local probe light the facades and gear. The planar reflection pass includes the performer and production kit. The street renderer composites animated rain, volumetric fog, bloom, lens flare and a subtle CRT treatment beneath the HUD. [Street asset details](assets/models/hong-kong-street/README.md)

## Portfolio character

The portfolio lobby uses Timothy’s rigged portrait with the tapered blue nape and fitted gunmetal glasses. The arrival, equipment presentation and listening loop use three retargeted performances from Pedestrian Conversations MoCap Pack 1. Both feet are planted from the sneaker soles. Equipping Cinema, Edit, Model, Mocap or Live switches to a dedicated looping performance with keyed gaze, brow, blink and mouth shapes. The camera has a support grip, the edit tablet takes a fingertip tap, the stylus traces a left-hand slate, the tracking wand sweeps a calibration pattern and the radio cues a silent call. The live hand props attach to the portrait’s calibrated sockets. The discipline-specific equipment GLBs also contain the stands, LED panels, monitors, turntable, tracking cameras and mixing desk. Film lights and displays illuminate both the portrait and the street. Reduced motion starts in idle. The compact site model includes the curved lenses and facial shapes. The live lens shader reflects the street lighting probe.

The actor adapter lives in `assets/js/operator.js`. It supplies the stage root, head, wrist and hips, the entrance duration, and methods to begin a transition and sample the pose. Refresh the street stills in `assets/media/main-street` when changing the actor.

Run `npm ci`, `npm run build` and `npm test` on Node 22.12+ to rebuild the committed runtime bundles and check the camera sequence, portrait rig, clips and discipline equipment.

With Chrome and Playwright Core installed, run `node tests/street-hud.browser.mjs http://127.0.0.1:8000/` against the local server to check the live character and HUD at desktop and phone sizes. Set `PLAYWRIGHT_CORE_PATH` if Playwright Core is installed outside this checkout.

Measure cold startup with `node tests/street-loading.browser.mjs http://127.0.0.1:8000/`. It launches a fresh Chrome profile per viewport, applies 32 Mbps downstream and 45 ms latency, and reports a GPU-confirmed first frame and the following paint opportunity on desktop, high-DPI phone and 4× main-thread CPU phone profiles. Append a trial count to repeat with fresh browsers. Touch devices with worker WebGL2 support render to an OffscreenCanvas. Chrome device emulation uses the host GPU.

On WebGL2 devices with parallel compilation, the lobby links the opening shader programs during download. A small hook in the vendored Three.js renderer reuses a program only when the shader sources and attribute-zero binding match, allowing for Three.js’s diagnostic material name. Other variants compile normally. After the first painted lobby frame, the renderer also links the street and portrait shader variants used by the equipment lights. Selecting a discipline downloads its gzip-compressed equipment. Browsers without native gzip decoding load the small fflate fallback on demand. Each kit is reused when the visitor returns, and the opening has no equipment download. The lobby loads one bundled renderer. Run `npm run build` after editing scene, GPU-entry or decoding-worker modules. It uses the pinned esbuild version in `package-lock.json`. After changing opening materials, run `node tests/capture-street-shaders.mjs http://127.0.0.1:8000/` to refresh the shader pack, then rebuild the bundles. Desktop reuses the initial canvas and WebGL context. On touch devices, the worker starts shader compilation as soon as it receives the canvas, while the renderer and assets download.
