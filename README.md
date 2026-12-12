# NoodleDoStuff Homepage

Static bilingual personal website for YU Kwan Yin Timothy.

## Pages

- English: `index.html`, `work.html`, `skillset.html`, `about.html`, `contact.html`, `links/`
- ZH-HK: `zh-hk/`

## Notes

The site is designed for GitHub Pages and uses relative URLs so it can be served from a project repository path.

## Reading and indexing

Each language has five HTML documents with canonical URLs, reciprocal language links, structured data and plain links to the rest of the portfolio. The HTML inside `#record-source` also supplies the in-game panels. Keep project IDs stable for shared URLs. The skill tree reads names, groups and descriptions from the native disclosures in each skillset page.

Use `?view=read` on any of the five routes to skip the street renderer. The same reading layout works with JavaScript disabled. Run `npm run build` after editing the page metadata, skills, projects or PDF links to refresh `assets/portfolio.json`. The JSON directory points to the public canonical URLs in both languages. Run `npm test` to check that it is in sync.

## Main street lobby

Serve the checkout with `python -m http.server 8000` and open `http://localhost:8000/`. The homepage is a single-screen game lobby. Selected work opens the screen credits and production case studies. The other lobby commands lead to the skill tree and contact details with downloads. The creator badge opens the profile. Their existing English and Traditional Chinese URLs remain valid.

The featured banner cycles through four projects with swipes, arrow keys or the previous and next buttons. The eye hides the interface. Use the footer to pause motion, change the camera or return to the 72-second automatic orbit. Drag horizontally across the street to rotate the camera around the performer. On phones the camera button cycles through Auto, Portrait and Wide and resets a manual rotation. The clock displays Hong Kong time.

The live scene has three quality settings. Changing quality reloads the same route. The address bar preserves the selection.

- **Balanced** (`?scene=balanced`) is the default for coarse pointers, screens up to 760 CSS pixels wide and data-saving browsers. It keeps the opening street textures, streams the rest of the street geometry and renders the performer, rain and wet-road reflections live. The original facial texture and the expressions used by the player are available in the first frame. It targets 30 fps, caps the drawing buffer at 540,000 pixels and scales it down after sustained frame drops.
- **Full** (`?scene=full`) is the desktop default. It streams the original textures, lighting and panorama after the opening frame.
- **Light** (`?scene=light`) uses the compact crossing with the same portrait and disables the weather and reflection passes. It reduces GPU work. Balanced has the smaller initial download.

Reduced motion and data saving start with a paused 3D frame. The opening stills show the live scene's starting composition while WebGL loads. Navigation remains available if WebGL fails.

Selecting a discipline opens a work panel at the same street crossing. Work, Technique and Equipment reframe the live performer and equipment. Portrait layouts keep the live scene between the discipline selector and the content sheet. The skill tree at `#skills` keeps six branches around the performer. Select a branch or use the arrows to move between them. On desktop the small diamonds select tool types. The tabs provide the same filters on phones. The 54 skills and their descriptions come from the localized skillset pages. Level values use the existing evidence scores in `assets/js/skill-meta.js`. Search all skills opens a catalogue, where Show on tree selects the result on its branch.

The operator stands at the crossing in the Hong Kong Street demo map. The night panorama and camera-local probe light the facades and gear. The planar reflection pass includes the performer and production kit. The street renderer composites animated rain, volumetric fog, bloom, lens flare and a subtle CRT treatment beneath the HUD. [Street asset details](assets/models/hong-kong-street/README.md)

## Portfolio character

The lobby pairs the Circuit 麵 with Slanted Caps, as shown in [the approved study](assets/mien/index.html#c-swap). The two-colour shirt print uses the paths in `assets/js/noodle-mark.js`. `npm run build` adds the dark outline for `assets/portfolio-mark.svg`. The compact browser icon lives in `assets/portfolio-favicon.svg`. The English and Chinese wordmarks and the Timothy Yu title are the `stencil-*.svg` files under `assets/mien`.

Run `npm run build:character` to generate `assets/models/operator-street.glb.gz` from the scanned portrait, then run `npm run build` to rebuild the site. The web model has one 56-joint skin. It keeps the original face texture, eyewear, eight motion clips and calibrated equipment sockets. The web build preserves the 51 expression channel names and packs the displacements used by the player. The master retains every source shape. Full mode refines the other surface maps after the first frame.

- `scripts/portrait-rig.mjs` rebuilds the bind pose, reshapes the limbs and clothing, distributes the forearm twist and retargets the motion to the new joint lengths.
- `scripts/portrait-tailoring.mjs` shapes the cotton folds, collar binding, sleeve hems, pocket edge and denim cuffs.
- `scripts/portrait-eyes.mjs` fits the eye pivots and corneal curvature. `scripts/portrait-hair.mjs` builds the closed scalp and swept layers around the photographed fringe. `assets/js/portrait-surfaces.js` controls the shirt print, skin response, hair movement and highlights.

### Editing the portrait in Blender

Run `node scripts/build-operator.mjs --master` for the full texture and shape data in `output/playwright/portrait-master.glb`. To include the six additional stage actions, start the local site and use `node scripts/build-operator.mjs --master --bake http://127.0.0.1:8000/` with the actual server address. The bake uses Chrome and Playwright Core to sample the live joint and facial motion at 30 fps. Equipment is attached separately on the site.

Run `blender -b --factory-startup --disable-autoexec --python-exit-code 1 --python scripts/portrait-blender.py` with Blender 5.2 to create `_3dAssets/Portrait Character/Portrait Character - rebuilt.blend`. The file opens in material preview. Enable overlays to inspect the rig. The four optional IK targets are aligned to the arm and leg endpoints at frame zero. The Pin constraints start with zero influence so the recorded motion plays freely. Save edits under a separate filename before rerunning this step. The website builds from the scan and scripts, so changes to the Blender copy are independent.

### Animation and equipment

The finger guides in `assets/js/portrait-grips.js` are relative to the equipment sockets. The mixer samples the original motion before the guides, crossfade and contact corrections run. Check the tablet, stylus and camera in the Equipment view after changing the grip positions in `assets/js/studio-gear.js`.

The portfolio lobby uses Timothy’s rigged portrait with the tapered blue nape and fitted gunmetal glasses. The arrival, equipment presentation and listening loop use three retargeted performances from Pedestrian Conversations MoCap Pack 1. Both feet are planted from the sneaker soles. Equipping Cinema, Edit, Model, Mocap or Live switches to a dedicated looping performance with keyed gaze, brow, blink and mouth shapes. The camera has a support grip, the edit tablet takes a fingertip tap, the stylus traces a left-hand slate, the tracking wand sweeps a calibration pattern and the radio cues a silent call. The live hand props attach to the portrait’s calibrated sockets. The discipline-specific equipment GLBs also contain the stands, LED panels, monitors, turntable, tracking cameras and mixing desk. Film lights and displays illuminate both the portrait and the street. Reduced motion starts in idle. All quality tiers share the same character geometry. The live lens shader reflects the street lighting probe.

At rest the right hand hangs beside the thigh. When the camera rises, it clears the glasses before the supporting hand follows the lens. The actor adapter lives in `assets/js/operator.js`. It supplies the stage root, head, wrist and hips, the entrance duration, and methods to begin a transition and sample the pose. Refresh the street stills in `assets/media/main-street` when changing the actor.

### Checks

Run `npm ci`, `npm run build` and `npm test` on Node 22.12+ to rebuild the committed runtime bundles and check the camera sequence, portrait rig, clips and discipline equipment.

With Chrome and Playwright Core installed, run `node tests/street-hud.browser.mjs http://127.0.0.1:8000/` against the local server to check the live character and HUD at desktop and phone sizes. Set `PLAYWRIGHT_CORE_PATH` if Playwright Core is installed outside this checkout.

Measure cold startup with `node tests/street-loading.browser.mjs http://127.0.0.1:8000/`. It launches a fresh Chrome profile per viewport, applies 32 Mbps downstream and 45 ms latency, and reports a GPU-confirmed first frame and the following paint opportunity on desktop, high-DPI phone and 4× main-thread CPU phone profiles. Append a trial count to repeat with fresh browsers. Touch devices with worker WebGL2 support render to an OffscreenCanvas. Chrome device emulation uses the host GPU.

On WebGL2 devices with parallel compilation, the lobby links the opening shader programs during download. A small hook in the vendored Three.js renderer reuses a program only when the shader sources and attribute-zero binding match, allowing for Three.js’s diagnostic material name. Other variants compile normally. After the first painted lobby frame, the renderer also links the street and portrait shader variants used by the equipment lights. Selecting a discipline downloads its gzip-compressed equipment. Browsers without native gzip decoding load the small fflate fallback on demand. Each kit is reused when the visitor returns, and the opening has no equipment download. The lobby loads one bundled renderer. Run `npm run build` after editing scene, GPU-entry or decoding-worker modules. It uses the pinned esbuild version in `package-lock.json`. After changing opening materials, run `node tests/capture-street-shaders.mjs http://127.0.0.1:8000/` to refresh the shader pack, then rebuild the bundles. Desktop reuses the initial canvas and WebGL context. On touch devices, the worker starts shader compilation as soon as it receives the canvas, while the renderer and assets download.
