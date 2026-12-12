(() => {
  const stage = document.getElementById('main');
  if(window.readPortfolio){
    for(const a of stage.querySelectorAll('a[href]')){
      if(a.origin!==location.origin || a.matches('.enter-scene,[href^="#"],[href*=".pdf"],[href="links/"],[type="application/json"]'))continue;
      const url=new URL(a.href);
      url.searchParams.set('view','read');
      a.href=url.href;
    }
    document.body.classList.add('reader-ready');
    return;
  }
  stage.records=stage.querySelector('#record-source');
  stage.classList.add('rooftop');
  document.body.className='game-page';
  const zh = document.documentElement.lang.startsWith('zh');
  const asset = new URL('../', document.currentScript.src);
  const tr = (en, tc) => zh ? tc : en;
  stage.setAttribute('aria-label',tr('Timothy Yu’s interactive portfolio','Timothy Yu 互動作品集'));
  const icon = name => `<svg aria-hidden="true"><use href="${asset}lobby-icons.svg#${name}"></use></svg>`;
  const skills=[
    ['cinema','camera','Film & photography','電影及攝影','film-title'],
    ['edit','cut','Editing / VFX','剪接及特效','film-title'],
    ['model','cube','Real-time 3D','即時三維製作','vp-title'],
    ['mocap','capture','Motion capture','動作捕捉','mocap-title'],
    ['live','broadcast','Live events','現場活動','event-title']
  ];
  const compactSkills={cinema:tr('Film','電影攝影'), edit:tr('Edit / VFX','剪接特效'), model:tr('3D','即時三維'), mocap:tr('Mocap','動作捕捉'), live:tr('Live','現場活動')};
  const visibilityLabel = tr('Show or hide interface','顯示或隱藏介面');
  const language = (zh ? '../' : 'zh-hk/') + location.search;
  const features = [
    ['vp-title','cover-led-stage','LED virtual stage','LED 虛擬影棚'],
    ['project-parallel-phantasia','project-parallel-phantasia','Parallel Phantasia','平行幻想'],
    ['mocap-title','motion-capture-vtuber-stage','Virtual artists','虛擬藝人製作'],
    ['event-title','events-production-control-room','Live show systems','現場演出系統']
  ];
  const cameras=[['auto','Auto','自動'],['portrait','Portrait','近景'],['wide','Wide','全景']];
  stage.innerHTML = `
    <a class="skip-scene" href="?view=read">${tr('Skip to reading view','跳至閱讀模式')}</a>
    <canvas class="city-canvas" aria-hidden="true"></canvas>
    <div class="orbit-surface" aria-hidden="true"></div>

    <div class="hud-grid"><header class="commander hud">
      <button type="button" data-panel="story" aria-label="${tr('NoodleDoStuff profile','麵仔開工 個人簡介')}">
        <img class="noodle-mark" src="${asset}portfolio-mark.svg?v=mien-3" alt=""><span>
          <strong><img src="${asset}mien/stencil-${tr('en','zh')}.svg" alt="${tr('NoodleDoStuff','麵仔開工')}" width="${tr(1010,478)}" height="100"></strong>
          <small>${tr('View profile','個人簡介')} ${icon('link')}</small>
        </span>
      </button>
    </header>

    <div class="resources">
      <a class="hud language" href="${language}" lang="${zh?'en':'zh-HK'}" aria-label="${zh?'English':'繁體中文'}">${icon('globe')}${zh?'EN':'繁中'}</a>
      <button type="button" class="eye" title="${visibilityLabel}" aria-label="${visibilityLabel}" aria-pressed="false">${icon('eye')}</button>
      <button class="hud" type="button" data-panel="settings" aria-label="${tr('Settings and language','設定及語言')}" title="${tr('Settings and language','設定及語言')}">${icon('cog')}</button>
    </div>
    <nav class="rail hud" aria-label="${tr('Choose a discipline to see work, techniques and equipment','選擇製作範疇，瀏覽作品、手法及器材')}">
      <small class="rail-title">${tr('Disciplines','製作範疇')}</small>
      ${skills.map(([id,symbol,en,tc,record])=>`<button type="button" data-kit="${id}" data-panel="discipline" data-record="${id}" data-case="${record}" aria-haspopup="dialog" aria-controls="portfolio-panel" aria-expanded="false" aria-label="${tr(en,tc)}"><i>${icon(symbol)}</i><span class="full-label">${tr(en,tc)}</span><span class="compact-label">${compactSkills[id]}</span></button>`).join('')}
    </nav>
    <nav class="operations hud" aria-label="${tr('Explore portfolio','瀏覽作品集')}">
      <div class="showcase" role="group" aria-label="${tr('Featured projects','精選作品')}">
        <button class="work-index" type="button" data-panel="missions">
          <img alt="" draggable="false" sizes="(orientation:portrait) 65vw, min(31vw,492px)">
          <small>${tr('Featured work','精選作品')}</small>
          <strong aria-live="polite"></strong>
          ${icon('link')}
          <span class="segments" aria-hidden="true">${features.map(()=>'<i></i>').join('')}</span>
        </button>
        <div class="pager">
          <button type="button" aria-label="${tr('Previous project','上一個作品')}">${icon('next')}</button>
          <button type="button" aria-label="${tr('Next project','下一個作品')}">${icon('next')}</button>
        </div>
      </div>
      <button class="all-work-command" type="button" data-panel="missions">
        ${icon('projects')}<span>${tr('All projects','全部作品')}</span>${icon('fast')}
      </button>
      <button class="skill-command" type="button" data-panel="skills">${icon('network')}${tr('Skill tree','技能樹')}</button>
      <button class="contact-command" type="button" data-panel="contact" aria-label="${tr('Contact & downloads','聯絡及下載')}" title="${tr('Contact & downloads','聯絡及下載')}">${icon('mail')}${tr('Contact','聯絡')}</button>
    </nav>
    <section class="identity hud">
      <button type="button" class="remove-kit">${icon('close')}${tr('Remove equipment','卸下器材')}</button>
      <h1><img src="${asset}mien/stencil-title.svg" alt="Timothy Yu" width="629" height="100"></h1>
      <small>${tr('Technical Director & Filmmaker','技術總監及影像創作人')}</small>
    </section>
    <footer class="ticker hud">
      <div class="location">${icon('pin')}${tr('Mong Kok, Hong Kong','香港旺角')} <time></time></div>
      <span class="scene-status" role="status">${tr('Loading 3D','載入 3D')}</span>
      <div class="orbit-tools">
        <button type="button" aria-label="${tr('Rotate left','向左旋轉')}">${icon('next')}</button>
        <span>${tr('Drag to rotate','拖曳旋轉')}</span>
        <button type="button" class="reset-camera">${tr('Reset view','重設視角')}</button>
        <button type="button" aria-label="${tr('Rotate right','向右旋轉')}">${icon('next')}</button>
      </div>
      <div class="view-tools" role="group" aria-label="${tr('Camera view','鏡頭視角')}">
        ${icon('focus')}
        ${cameras.map(([id,en,tc])=>`<button type="button" data-camera="${id}" aria-pressed="${id==='auto'}">${tr(en,tc)}</button>`).join('')}
        <button type="button" class="cycle-camera">${icon('focus')}<span></span>${icon('chevron')}</button>
        <button type="button" class="motion">${icon('pause')}${icon('play')}</button>
      </div>
    </footer></div>
    <dialog id="portfolio-panel" class="game-panel" aria-labelledby="panel-title">
      <div class="panel-head"><h2 id="panel-title" tabindex="-1"></h2><span class="tree-count"></span><select class="kit-picker" aria-label="${tr('Production discipline','製作範疇')}"><option value="" disabled>${tr('Disciplines','製作範疇')}</option>${skills.map(([id,,en,tc])=>`<option value="${id}">${tr(en,tc)}</option>`).join('')}</select><button type="button" class="close" aria-label="${tr('Return to lobby','返回大廳')}">${icon('close')}</button></div>
      <nav class="skill-map" hidden aria-label="${tr('Skill tree branches','技能樹分支')}"></nav>
      <nav class="inspection" hidden aria-label="${tr('Discipline view','製作範疇檢視')}">
        ${[['work','frame','Work','作品'],['technique','target','Technique','手法'],['equipment','layer','Equipment','器材']].map(([key,symbol,en,tc])=>`<button type="button" data-inspection="${key}" aria-pressed="false">${icon(symbol)}${tr(en,tc)}</button>`).join('')}
      </nav>
      <div class="panel-body"></div>
    </dialog>
    <div data-scene-controls hidden>
      <button type="button" data-pause disabled aria-pressed="false">${tr('Still view','靜態畫面')}</button>
      <h3 class="list-title" id="quality-title">${tr('3D quality','3D 畫質')}</h3>
      <div class="quality" role="group" aria-labelledby="quality-title">
        <button type="button" data-quality="light" data-switch-scene>${tr('Light','輕量')}</button>
        <button type="button" data-quality="balanced">${tr('Balanced','平衡')}</button>
        <button type="button" data-quality="full">${tr('Full','高畫質')}</button>
      </div>
      <p>${tr('Light removes rain and reflections. Balanced uses smaller textures. Full keeps the finest detail. Changing quality reloads the scene.','輕量模式關閉雨景和倒影。平衡模式使用較小的貼圖，高畫質模式保留最多細節。切換畫質會重新載入場景。')}</p>
    </div>
  `;

  const clock = stage.querySelector('time');
  const localTime = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Hong_Kong',hour:'2-digit',minute:'2-digit'});
  function tick(){
    clock.textContent = localTime.format(new Date()) + ' HKT';
    setTimeout(tick,60000 - Date.now()%60000);
  }
  tick();

  const feature = stage.querySelector('.work-index');
  const image = feature.querySelector('img');
  let index = 0,slide;
  function featureAt(i){
    if(feature.dataset.record){
      const forward=i>index;
      stage.dispatchEvent(new CustomEvent('featurechange',{detail:forward?'next':'previous'}));
      slide?.cancel();
      if(!matchMedia('(prefers-reduced-motion:reduce)').matches && !stage.hasAttribute('data-motion-paused')){
        slide=image.animate([{opacity:.35,transform:'scale(1.09) translateX('+(forward?3:-3)+'%)'},{opacity:1,transform:'none'}],
          {duration:330,easing:'cubic-bezier(.17,.75,.23,1)'});
      }
    }
    index = (i + features.length) % features.length;
    const [record,photo,en,tc] = features[index];
    feature.dataset.record = record;
    feature.querySelector('strong').textContent = tr(en,tc);
    const url = new URL('media/portfolio/'+photo,asset);
    image.srcset = url+'-480.jpg 480w, '+url+'-800.jpg 800w';
    image.src = url+'-480.jpg';
    feature.querySelectorAll('i').forEach((segment,n)=>segment.classList.toggle('current',n===index));
  }
  featureAt(0);
  stage.querySelectorAll('.pager button').forEach((button,n)=>{
    button.addEventListener('click',()=>featureAt(index+(n?1:-1)));
  });
  stage.querySelector('.showcase').addEventListener('keydown',event=>{
    if(event.key!=='ArrowLeft' && event.key!=='ArrowRight')return;
    event.preventDefault();
    featureAt(index+(event.key==='ArrowLeft'?-1:1));
  });
  let origin, swiped=false;
  feature.addEventListener('pointerdown',event=>{
    if(!event.isPrimary || event.button!==0)return;
    swiped=false;
    origin=event.clientX;
    feature.setPointerCapture(event.pointerId);
  });
  feature.addEventListener('pointerup',event=>{
    if(!feature.hasPointerCapture(event.pointerId))return;
    const dx=event.clientX-origin;
    if(Math.abs(dx)<36)return;
    swiped=true;
    featureAt(index+(dx<0?1:-1));
  });
  feature.addEventListener('click',event=>{
    if(swiped && event.detail)event.stopImmediatePropagation();
    swiped=false;
  });

  const cycle=stage.querySelector('.cycle-camera');
  const views=stage.querySelectorAll('[data-camera]');
  let camera=0;
  function frame(i){
    camera=i;
    delete stage.dataset.orbit;
    const [id,en,tc]=cameras[i];
    stage.dataset.camera=id;
    views.forEach((button,n)=>button.setAttribute('aria-pressed',String(i===n)));
    cycle.querySelector('span').textContent=tr(en,tc);
    cycle.setAttribute('aria-label',tr('Switch camera, current view ','切換鏡頭，目前為')+tr(en,tc));
    stage.dispatchEvent(new Event('posechange'));
  }
  frame(0);
  views.forEach((button,n)=>button.addEventListener('click',()=>frame(n)));
  cycle.addEventListener('click',()=>frame('orbit' in stage.dataset ? camera : (camera+1)%cameras.length));

  // Keep the camera in the chosen position until a preset or a panel takes over.
  const surface=stage.querySelector('.orbit-surface');
  const reset=stage.querySelector('.reset-camera');
  let startX, startAngle, dragFrame;
  const angle=()=>Number(stage.dataset.orbit || 0);
  function orbit(value){
    if(stage.dataset.open || !stage.classList.contains('scene-ready'))return;
    if(!('orbit' in stage.dataset)){
      cycle.querySelector('span').textContent=reset.textContent;
      cycle.setAttribute('aria-label',reset.textContent);
      views.forEach(button=>button.setAttribute('aria-pressed','false'));
    }
    stage.dataset.orbit=String(value);
    stage.dispatchEvent(new Event('posechange'));
  }
  surface.addEventListener('pointerdown',event=>{
    if(!event.isPrimary || event.button!==0)return;
    startX=event.clientX;
    startAngle=angle();
    surface.setPointerCapture(event.pointerId);
  });
  surface.addEventListener('pointermove',event=>{
    if(!surface.hasPointerCapture(event.pointerId))return;
    const dx=event.clientX-startX;
    if(Math.abs(dx)<4 && !('orbit' in stage.dataset))return;
    cancelAnimationFrame(dragFrame);
    dragFrame=requestAnimationFrame(()=>orbit(startAngle-dx*4/Math.min(stage.clientWidth,850)));
  });
  reset.addEventListener('click',()=>frame(camera));
  stage.querySelector('.orbit-tools button:first-child').addEventListener('click',()=>orbit(angle()-.45));
  stage.querySelector('.orbit-tools button:last-child').addEventListener('click',()=>orbit(angle()+.45));
  stage.querySelector('dialog').addEventListener('panelchange',()=>{
    if('orbit' in stage.dataset)frame(camera);
  });

  const pause=stage.querySelector('[data-pause]'), motion=stage.querySelector('.motion');
  function syncMotion(){
    motion.disabled=pause.disabled;
    motion.title=pause.textContent;
    motion.setAttribute('aria-label',motion.title);
  }
  new MutationObserver(syncMotion).observe(pause,{childList:true,attributes:true});
  syncMotion();
  motion.addEventListener('click',()=>pause.click());
})();
