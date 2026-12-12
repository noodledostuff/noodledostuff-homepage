// Run against a served checkout with Playwright Core and Chromium installed.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';

const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_CORE_PATH || 'playwright-core');
const base=process.argv[2] || 'http://127.0.0.1:8000/';
const browser=await chromium.launch({channel:'chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try {
  for(const [width,height] of [[1000,640],[390,844]]){
    const page=await browser.newPage({reducedMotion:'reduce',viewport:{width,height},hasTouch:width===390});
    await page.goto(new URL('#skills',base).href,{waitUntil:'domcontentloaded'});
    await page.locator('.scene-ready[data-tree]').waitFor({timeout:120000});
    assert.equal(await page.locator('[data-pause]').getAttribute('aria-pressed'),'true');
    assert.equal(await page.locator('video').count(),0);
    assert.equal(await page.evaluate(()=>performance.getEntriesByType('resource').some(e=>e.name.includes('/models/equipment/'))),false);
    if(width===1000){
      for(const viewport of [{width:812,height:375},{width:390,height:844},{width,height}]){
        await page.setViewportSize(viewport);
        await page.waitForFunction(()=>{
          const canvas=document.querySelector('.city-canvas');
          return Math.abs(canvas.width*canvas.clientHeight/canvas.clientWidth-canvas.height)<2;
        });
      }
      const continuous=await page.evaluate(async()=>{
        const {streetOperator}=await import('./assets/js/street-operator.js');
        const {PerspectiveCamera,Vector3}=await import('./assets/vendor/three/three.module.min.js');
        const stage=document.createElement('div'),rig=await streetOperator(stage);
        const camera=new PerspectiveCamera(56,1.6,.1,550);
        function sample(t,panel){
          if(panel)stage.dataset.open=panel;else delete stage.dataset.open;
          rig.pose(t,0,false);rig.framing(camera,1000,640,false);
          return camera.position.clone();
        }
        const head=rig.scene.getObjectByName('mixamorigHead'),hips=rig.scene.getObjectByName('mixamorigHips');
        const wrist=rig.scene.getObjectByName('mixamorigLeftHand');
        const world=bone=>bone.getWorldPosition(new Vector3());
        const lobby=sample(0),handStart=world(wrist),start=sample(1,'missions'),moving=sample(1.7,'missions');
        const held=world(wrist);
        rig.pose(1.7,0,true);rig.framing(camera,1000,640,true);
        if(held.distanceTo(world(wrist))>1e-6 || moving.distanceTo(camera.position)>1e-6)return false;
        const headAboveHips=world(head).y-world(hips).y;
        if(headAboveHips<.45 || headAboveHips>.75 || handStart.distanceTo(world(wrist))<.03)return false;
        const interrupted=sample(1.7,'skills'),tree=sample(3.3,'skills');
        sample(6,'missions');
        const overhead=sample(8,'missions');
        return lobby.distanceTo(start)<1e-6 && moving.distanceTo(start)>.1 &&
          interrupted.distanceTo(moving)<1e-6 && tree.distanceTo(moving)>.1 && overhead.y>3;
      });
      assert.ok(continuous,'An interrupted orbit must start at the displayed camera position');
    }
    const clippedReviewDisplay=await page.evaluate(async({width,height})=>{
      const {streetOperator}=await import('./assets/js/street-operator.js');
      const {PerspectiveCamera,Scene,Vector3}=await import('./assets/vendor/three/three.module.min.js');
      const stage=document.createElement('div');
      Object.assign(stage.dataset,{open:'discipline',skill:'edit',inspection:'technique'});
      let ready=false;
      const rig=await streetOperator(stage,undefined,false,new Scene(),key=>{ready=key==='edit';});
      for(let i=0;i<180 && !ready;i++){rig.pose(1.7,0,true);await new Promise(requestAnimationFrame);}
      if(!ready)return 'Review station failed to mount';
      const tablet=rig.scene.getObjectByName('Kit_edit');
      let monitor;
      rig.scene.traverse(part=>{if(part.material?.name==='review face')monitor=part;});
      if(!tablet || !monitor)return 'Missing display';
      const camera=new PerspectiveCamera(50,width/height,.08,550),corner=new Vector3();
      for(const time of [1.7,2,3,4,5]){
        rig.pose(time,.1,false);rig.framing(camera,width,height,true);
        for(const display of [tablet,monitor]){
          let clipped=false;
          display.traverse(part=>{
            if(!part.isMesh)return;
            part.geometry.computeBoundingBox();
            const {min,max}=part.geometry.boundingBox;
            for(const x of [min.x,max.x])for(const y of [min.y,max.y])for(const z of [min.z,max.z]){
              part.localToWorld(corner.set(x,y,z)).project(camera);
              const u=(corner.x+1)/2,v=(1-corner.y)/2;
              if(u<0 || u>(height>width ? 1 : .69) || v<(height>width ? .08 : 0) ||
                v>(height>width ? .69 : 1) || Math.abs(corner.z)>1)clipped=true;
            }
          });
          if(clipped)return display.name+' clipped at '+time;
        }
      }
      return '';
    },{width,height});
    assert.equal(clippedReviewDisplay,'','Both picture-review displays must fit the visible stage');
    if(width===1000){
      const drift=await page.evaluate(async()=>{
        const {createOperator}=await import('./assets/js/operator.js?v=opening-13');
        const {Vector3}=await import('./assets/vendor/three/three.module.min.js');
        const actor=await createOperator();
        const feet=['Left','Right'].map(side=>actor.root.getObjectByName('mixamorig'+side+'Foot'));
        const anchors=feet.map(foot=>foot.getWorldPosition(new Vector3()));
        let furthest=0;
        const point=new Vector3();
        for(const presenting of [true,false]){
          actor.begin(presenting);
          for(const t of [0,.08,.16,.65,actor.duration-.17,actor.duration-.10,actor.duration+.2]){
            actor.pose(t,t,false);
            feet.forEach((foot,i)=>{furthest=Math.max(furthest,foot.getWorldPosition(point).distanceTo(anchors[i]));});
          }
        }
        return furthest;
      });
      assert.ok(drift<.002,'The planted ankles should hold through interrupted gestures and the return to listening');
    }
    if(width===1000){
      const performances=await page.evaluate(async()=>{
        const {createOperator}=await import('./assets/js/operator.js?v=opening-13');
        const {Vector3,Scene}=await import('./assets/vendor/three/three.module.min.js');
        const actor=await createOperator(),rows=[];
        const joint=name=>actor.root.getObjectByName('mixamorig'+name);
        const fingers=['Index','Middle','Ring','Pinky','Thumb'].map(f=>[2,3].map(i=>joint('RightHand'+f+i)));
        const feet=['Left','Right'].map(side=>joint(side+'Foot'));
        const anchors=feet.map(f=>f.getWorldPosition(new Vector3()));
        const arms=['Left','Right'].map(side=>['ForeArm','Hand','HandMiddle1'].map(part=>joint(side+part)));
        const {studioGear,loadStudioEquipment}=await import('./assets/js/studio-gear.js');
        const scene=new Scene();scene.add(actor.root);
        const gear=studioGear(scene,scene,actor.root);
        let skin;actor.root.traverse(n=>{if(n.morphTargetDictionary?.jawOpen!==undefined)skin=n;});
        for(const key of ['cinema','edit','model','mocap','live']){
          gear.mount(key,await loadStudioEquipment(key));
          actor.begin(key);const duration=actor.duration,prop=actor.root.getObjectByName('Kit_'+key);
          let maximumJaw=0,blink=0,look=0,travel=0,start;
          let ankleDrift=0,bend=0,wristBend=0,press=Infinity,lift=0,clearance=Infinity;
          for(let i=0;i<=60;i++){
            const t=duration*i/60;
            actor.pose(t,t,false);
            gear.show(key,t,duration/60,false);
            feet.forEach((foot,k)=>{ankleDrift=Math.max(ankleDrift,foot.getWorldPosition(new Vector3()).distanceTo(anchors[k]));});
            if(t>.45){
              for(const arm of arms){
                const [elbow,wrist,knuckle]=arm.map(b=>b.getWorldPosition(new Vector3()));
                wristBend=Math.max(wristBend,knuckle.sub(wrist).angleTo(wrist.sub(elbow)));
              }
              for(const [middle,tip] of fingers){
                const axis=bone=>new Vector3(0,1,0).transformDirection(bone.matrixWorld);
                tip.updateWorldMatrix(true,false);
                bend=Math.max(bend,axis(middle).angleTo(axis(tip)));
              }
              if(key==='cinema'){
                const head=joint('Head'),camera=actor.root.getObjectByName('Grip_cinema');
                for(const point of [[-.055,.062,.13],[.055,.062,.13],[0,.048,.138],[0,.019,.137]]){
                  const rear=camera.worldToLocal(head.localToWorld(new Vector3(...point)));
                  clearance=Math.min(clearance,-.0335-rear.x);
                }
              }
              if(key==='edit'||key==='model'){
                const screen=key==='edit'?prop:actor.root.getObjectByName('Kit_model_slate');
                const contact=key==='edit'?fingers[0][1].localToWorld(new Vector3(0,.028,0)):
                  prop.getObjectByName('Stylus_nib').localToWorld(new Vector3(0,-.003,0));
                const gap=screen.worldToLocal(contact).z-.009;
                press=Math.min(press,gap);lift=Math.max(lift,gap);
              }
            }
            const position=prop.getWorldPosition(new Vector3());
            if(i===1)start=position.clone();
            if(start)travel=Math.max(travel,position.distanceTo(start));
            const weight=name=>skin.morphTargetInfluences[skin.morphTargetDictionary[name]];
            maximumJaw=Math.max(maximumJaw,weight('jawOpen'));blink=Math.max(blink,weight('eyeBlinkLeft'));
            look=Math.max(look,weight('eyeLookDownLeft'),weight('eyeLookOutLeft'));
          }
          actor.pose(20,0,true);
          rows.push({key,blink,look,travel,maximumJaw,scale:prop.scale.x,ankleDrift,bend,wristBend,press,lift,clearance});
        }
        return rows;
      });
      for(const row of performances){
        assert.ok(row.travel>.025&&row.blink>.45&&row.look>.05,row.key);
        if(row.key==='cinema')assert.ok(row.clearance>.004,'Camera back clears the nose and frames by at least 4 mm');
        assert.equal(row.scale,1,row.key+' paused hold');
        assert.ok(row.ankleDrift<.0025,row.key+' feet remain planted through kit changes');
        assert.ok(row.bend<Math.PI/2,row.key+' distal phalanges must not fold backwards');
        assert.ok(row.wristBend<Math.PI/2,row.key+' wrists stay below a right angle to the forearm');
        if(row.key==='model'||row.key==='edit'){
          assert.ok(row.press>-.0005 && row.press<.0025 && row.lift>.012,row.key+' tool touches and clears the display');
        }
      }
      assert.ok(performances.find(r=>r.key==='live').maximumJaw>.16);
    }
    assert.equal(await page.locator('.branch-node').count(),6);
    const frame=await page.screenshot();
    // Sample the lit face between the skill nodes, above the dark shirt.
    const lit=await page.evaluate(async data=>{
      const image=await createImageBitmap(await (await fetch('data:image/png;base64,'+data)).blob());
      const ctx=document.createElement('canvas').getContext('2d');
      const portrait=innerHeight>innerWidth;
      const x=(portrait ? .535 : .341)*image.width,y=(portrait ? .176 : .322)*image.height;
      ctx.drawImage(image,x-20,y-20,40,40,0,0,40,40);
      const pixels=ctx.getImageData(0,0,40,40).data;
      let count=0;
      for(let i=0;i<pixels.length;i+=4)if(Math.max(pixels[i],pixels[i+1],pixels[i+2])>55)count++;
      return count;
    },frame.toString('base64'));
    assert.ok(lit>160,'Street performer must be visible in the open center of the skill map');
    await page.locator('[data-branch="capture"]').click();
    const types=page.locator('.type-node');
    assert.ok(await types.count()>0);
    for(const type of await types.all()){
      const size=await type.boundingBox();
      assert.ok(size.width>=44 && size.height>=44,'Skill categories must have usable touch targets');
    }
    await types.last().click();
    assert.equal(await types.last().getAttribute('aria-pressed'),'true');
    await page.locator('.tree-root').click();
    await page.locator('[data-branch="capture"][aria-pressed="true"]').waitFor();
    await page.locator('.tree-leaves button').first().click();
    const selectedTool=await page.locator('.tree-leaves button[aria-pressed="true"]').textContent();
    assert.ok(selectedTool);
    assert.equal(await page.locator('.node-detail strong').textContent(),selectedTool);
    assert.equal(await page.locator('.orbit-path.active').count(),1);
    assert.equal(await page.locator('.orbit-path.active .orbit-link.lit').count(),await types.count());
    assert.equal(await page.locator('.skill-score b').innerText(),String(await page.evaluate(key=>window.skillVisuals[key].level,selectedTool)));
    await page.locator('.tool-index').click();
    const search=page.locator('[data-skill-search]');
    await search.fill('no-matching-tool-123');
    await page.locator('.skill-empty.is-visible').waitFor();
    assert.equal(await page.locator('.show-branch').isVisible(),false);
    await search.fill('Python');
    await page.locator('.show-branch').waitFor();
    assert.equal(await page.locator('[data-skill-title]').textContent(),'Python');
    await page.locator('[data-skill-inspector-icon]').evaluate(img=>img.decode());
    await page.locator('.show-branch').click();
    await page.locator('[data-tree] [data-branch=software][aria-pressed=true]').waitFor();
    assert.equal(await page.locator('.node-detail strong').textContent(),'Python');
    await page.locator('.tool-index').click();
    await page.locator('.record-back').click();
    await page.locator('[data-tree] .node-detail strong').waitFor();
    assert.equal(await page.locator('.node-detail strong').textContent(),'Python');
    assert.equal(await page.locator('.level-up').count(),0);
    await page.locator('.close').click();
    await page.locator('.rooftop:not([data-open])').waitFor();
    await page.getByRole('heading',{name:'Timothy Yu',level:1}).waitFor();
    const brand=page.locator('.commander img, .identity h1 img');
    assert.equal(await brand.count(),3);
    await brand.evaluateAll(images=>Promise.all(images.map(img=>img.decode())));
    const logoBox=await page.getByRole('button',{name:'NoodleDoStuff profile'}).boundingBox();
    const resources=await page.locator('.resources').boundingBox();
    assert.ok(logoBox.x+logoBox.width<=resources.x-8,'Wordmark must clear the language control');
    const feature=page.locator('.work-index');
    await page.getByRole('button',{name:'Next project'}).click();
    assert.equal(await feature.getAttribute('data-record'),'project-parallel-phantasia');
    await feature.press('ArrowLeft');
    assert.equal(await feature.getAttribute('data-record'),'vp-title');
    const slide=await feature.boundingBox();
    const swipeY=slide.y+slide.height*.4;
    await page.mouse.move(slide.x+slide.width*.75,swipeY);
    await page.mouse.down();
    await page.mouse.move(slide.x+slide.width*.25,swipeY,{steps:4});
    await page.mouse.up();
    assert.equal(await feature.getAttribute('data-record'),'project-parallel-phantasia');
    assert.equal(await page.locator('dialog[open]').count(),0);
    await feature.click();
    await page.locator('.panel-body #project-parallel-phantasia').waitFor();
    await page.locator('.close').click();
    await page.getByRole('button',{name:'Previous project'}).click();
    const selectCamera=async key=>{
      if(width===390)await page.locator('.cycle-camera').tap();
      else await page.locator('[data-camera="'+key+'"]').click();
      await page.locator('.rooftop[data-camera="'+key+'"]').waitFor();
    };
    for(const key of ['portrait','wide','auto'])await selectCamera(key);
    await page.mouse.move(width*.5,height*.3);
    await page.mouse.down();
    await page.mouse.move(width*.65,height*.3,{steps:4});
    await page.mouse.up();
    await page.locator('.rooftop[data-orbit]').waitFor();
    await page.getByRole('button',{name:'Reset view'}).click();
    assert.equal(await page.locator('.rooftop[data-orbit]').count(),0);
    await page.locator('.eye').click();
    await feature.waitFor({state:'hidden'});
    await page.keyboard.press('Escape');
    await feature.waitFor({state:'visible'});
    await page.locator('.work-index').click();
    await page.locator('.panel-body #vp-title').waitFor();
    await page.locator('.close').click();
    await page.locator('.all-work-command').click();
    const project=page.locator('.project-feature').first();
    await project.waitFor();assert.equal(await page.locator('.project-feature').count(),4);
    const filters=page.locator('.work-filters button');
    await filters.last().click();
    assert.equal(await page.locator('.project-list:visible').count(),0);
    await project.click();
    await page.locator('.project-actions .copy-value').waitFor();
    assert.match(await page.locator('.project-actions .copy-value').getAttribute('title'),/work\.html#project-parallel-phantasia$/);
    await page.locator('.record-back').click();
    await page.locator('.work-filters button:last-child[aria-pressed="true"]').waitFor();
    assert.ok(await project.evaluate(a=>document.activeElement===a));
    await project.click();await page.locator('.panel-body #project-parallel-phantasia').waitFor();
    await page.locator('.tool-index').click();
    await page.locator('.panel-body a[href^="mailto:"]').first().waitFor();
    assert.equal(await page.locator('.contact-row .copy-value').count(),2);
    assert.ok(await page.locator('.contact-row').evaluateAll(rows=>rows.every(row=>
      row.scrollWidth<=row.clientWidth+1 && row.querySelector('a').clientWidth>row.clientWidth*.65
    )), 'Email addresses should use most of each row');
    assert.equal(await page.locator('.panel-body a[href$=".pdf"]').count(),2);
    await page.locator('.close').click();
    await page.locator('.rooftop:not([data-open])').waitFor();
    const equipmentLoaded=page.waitForResponse(r=>r.url().includes('/models/equipment/cinema.glb') && r.ok());
    await page.locator('.rail [data-kit="cinema"]').click();
    await equipmentLoaded;
    await page.locator('[data-equipment-ready="cinema"]').waitFor();
    await page.locator('.close').click();
    await page.locator('.remove-kit').click();
    await page.locator('.rooftop:not([data-skill])').waitFor();
    await page.locator('.rail [data-kit="cinema"]').click();
    await page.locator('button[data-inspection="equipment"]').click();
    await page.locator('.equipment-list [data-item="0"][aria-pressed="true"]').waitFor();
    await page.locator('.equipment-list [data-item="1"]').click();
    await page.locator('[data-equipment-item="1"] .equipment-list [data-item="1"][aria-pressed="true"]').waitFor();
    async function switchDiscipline(key) {
      const button=page.locator('.rail [data-kit="'+key+'"]');
      if(height>width)await page.locator('.kit-picker').selectOption(key);
      else await button.click();
      await page.locator('[data-skill="'+key+'"][data-equipment-item="0"] .equipment-list [data-item="0"][aria-pressed="true"]').waitFor();
    }
    await switchDiscipline('edit');
    await switchDiscipline('cinema');
    await page.locator('button[data-inspection="technique"]').click();
    for(const [key,initial,next] of [['cinema','on','off'],['edit','luma','color'],['model','left','right'],['mocap','both','single'],['live','standby','go']]){
      if(height>width)await page.locator('.kit-picker').selectOption(key);
      else await page.locator('.rail [data-kit="'+key+'"]').click();
      await page.locator('[data-skill="'+key+'"][data-demo="'+initial+'"]').waitFor();
      const choice=page.locator('.technique-control button[value="'+next+'"]');
      await choice.click();
      assert.equal(await choice.getAttribute('aria-pressed'),'true');
      assert.equal(await page.locator('.rooftop').getAttribute('data-demo'),next);
    }
    if(height>width)await page.locator('.kit-picker').selectOption('cinema');
    else await page.locator('.rail [data-kit="cinema"]').click();
    await page.locator('[data-skill="cinema"][data-demo="on"]').waitFor();
    await page.locator('button[data-inspection="work"]').click();
    assert.equal(await page.locator('.rooftop').getAttribute('data-demo'),null);
    for(const view of ['work','technique','equipment']){
      await page.locator('button[data-inspection="'+view+'"]').click();
      if(view==='technique')await page.locator('.technique-control button[value="off"]').click();
      if(view==='equipment')await page.locator('.equipment-list button[data-item="1"]').click();
      const link=page.locator(view==='work'?'.discipline-record':'.practice-note a');
      await link.focus();await link.press('Enter');
      await page.locator('.panel-body #project-angela-pang-growth').waitFor();
      if(view==='technique')await page.goBack();else await page.locator('.record-back').click();
      await page.locator('[data-inspection="'+view+'"] .panel-body a:focus').waitFor();
      assert.ok(await link.evaluate(a=>a===document.activeElement));
      if(view==='technique')assert.equal(await page.locator('.rooftop').getAttribute('data-demo'),'off');
      if(view==='equipment')assert.equal(await page.locator('.rooftop').getAttribute('data-equipment-item'),'1');
    }
    await page.locator('button[data-inspection="work"]').click();
    await page.locator('.discipline-skills').click();
    await page.locator('[data-branch="media"][aria-pressed="true"]').waitFor();
    await page.close();
  }
  const mobile=await browser.newPage({hasTouch:true,viewport:{width:900,height:450},reducedMotion:'no-preference'});
  const requests=[], errors=[];
  mobile.on('request',req=>requests.push(req.url()));
  mobile.on('pageerror',error=>errors.push(error.message));
  let allowDetail;
  const holdDetail = new Promise(resolve => { allowDetail = resolve; });
  await mobile.route(/\/(?:(?:materials|surface)-[a-f0-9]+|portrait-detail)\.bin$/,async route => { await holdDetail; await route.continue(); });
  await mobile.goto(base,{waitUntil:'domcontentloaded'});
  await mobile.locator('.scene-ready').waitFor({timeout:120000});
  assert.ok(requests.some(u=>u.includes('street-entry-v1.bin.gz')));
  assert.ok(!requests.some(u=>u.includes('street-layout-v1.bin.gz')));
  assert.equal(requests.filter(u=>new URL(u).pathname.endsWith('/operator-street.glb.gz')).length,1);
  assert.ok(!requests.some(u=>/compact\.glb|\.mp4/i.test(u)));
  assert.equal(await mobile.locator('[data-materials-ready]').count(),0);
  allowDetail();
  await mobile.locator('[data-materials-ready]').waitFor({timeout:120000});
  assert.ok(!requests.some(u=>/\/(?:materials-|surface-|portrait-detail\.bin|shanghai-bund-night\.webp)/.test(u)),
    'Balanced mode must skip the full desktop texture packs');
  assert.ok(!requests.some(u=>u.includes('/models/portrait-')),'The actor includes all expressions and colours at first paint');
  assert.ok(!requests.some(u=>u.endsWith('/crossing.gltf')), 'The opening should use the packed street');
  await mobile.locator('.pager button').last().click();
  assert.match(await mobile.locator('.rooftop').getAttribute('data-reaction'),/^next:/);
  await mobile.locator('[data-panel="settings"]').click();
  assert.match(await mobile.locator('.rooftop').getAttribute('data-reaction'),/^settings:/);
  await mobile.locator('[data-quality="balanced"][aria-pressed="true"]').waitFor();
  await mobile.locator('[data-pause]').click();
  await mobile.locator('[data-motion-paused]').waitFor();
  await mobile.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(resolve)))));
  const frame=()=>mobile.locator('.city-canvas').screenshot();
  const stopped=await frame();
  await mobile.waitForTimeout(250);
  assert.deepEqual(await frame(),stopped);
  await mobile.locator('[data-pause]').click();
  await mobile.locator('[data-pause][aria-pressed="false"]').waitFor();
  await mobile.waitForTimeout(350);
  assert.notDeepEqual(await frame(),stopped);
  const compactStreet = mobile.waitForResponse(r=>r.url().includes('crossing-compact.glb') && r.ok());
  await mobile.locator('[data-switch-scene]').click();
  await compactStreet;
  assert.equal(new URL(mobile.url()).searchParams.get('scene'),'light');
  await mobile.locator('.scene-ready').waitFor({timeout:120000});
  assert.ok(requests.some(u=>u.includes('crossing-compact.glb')));
  assert.ok(requests.filter(u=>new URL(u).pathname.endsWith('/operator-street.glb.gz')).length>=2,'Light mode must use the same actor');
  assert.ok(!requests.some(u=>u.includes('/models/portrait-')));
  await mobile.locator('.close').click();
  await mobile.locator('.rooftop:not([data-open])').waitFor();
  assert.equal(new URL(mobile.url()).searchParams.get('scene'),'light','Closing Settings must keep the new quality');
  assert.deepEqual(errors,[]);

} finally {
  await browser.close();
}
