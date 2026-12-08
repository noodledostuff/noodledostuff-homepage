(() => {
  const stage=document.querySelector('.rooftop');
  if (!stage) return;
  const zh=document.documentElement.lang.startsWith('zh'), tr=(en,tc)=>zh?tc:en;
  const entry=stage.dataset.entry, dialog=stage.querySelector('dialog'), body=dialog.querySelector('.panel-body');
  const sceneControls=stage.querySelector('[data-scene-controls]'), focusReturn=stage.querySelector('.work-index');
  const asset=new URL('../',document.currentScript.src);
  const files={missions:'work.html',story:'about.html',skills:'skillset.html',contact:'contact.html',lobby:'index.html'};
  const panels={
    missions:tr('Selected work','作品集'), skills:tr('Skill tree','技能樹'),
    story:tr('Profile','個人簡介'), contact:tr('Contact & downloads','聯絡及下載'),
    archive:tr('Downloads & links','下載及連結'), discipline:tr('Discipline','製作範疇'),
    news:tr('Creative practice','創作實務'), settings:tr('Settings','設定')
  };
  const hashes={missions:'work',story:'profile',archive:'downloads',news:'practice'};
  const destinations=Object.fromEntries(Object.entries(hashes).map(([key,hash])=>[hash,key]));
  const panelShots={missions:'lean',story:'gaze',contact:'gaze',archive:'rear',news:'turn'};
  const pages=new Map([[entry,Promise.resolve(document.querySelector('#record-source').content)]]);
  let revision=0, lastControl=focusReturn, current='';
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  let panelAnimation;
  function animatePanel(enter){
    panelAnimation?.cancel();
    if(reduced.matches || stage.hasAttribute('data-motion-paused'))return;
    const folded={opacity:0,translate:wide.matches?'8px 0':'0 6px'};
    const visible={opacity:1,translate:'0 0'};
    panelAnimation=dialog.animate(enter?[folded,visible]:[visible,folded],{
      duration:enter?200:100,easing:enter?'cubic-bezier(.16,1,.3,1)':'ease-in',fill:'backwards'
    });
    return panelAnimation.finished.catch(()=>{});
  }
  function dataFor(key) {
    if (!pages.has(key)) {
      const task=fetch(files[key]).then(response=>{
        if (!response.ok) throw Error(response.status);
        return response.text();
      }).then(html=>new DOMParser().parseFromString(html,'text/html').querySelector('#record-source').content)
        .catch(error=>{pages.delete(key);throw error;});
      pages.set(key,task);
    }
    return pages.get(key);
  }
  function el(tag,text,cls) {
    const node=document.createElement(tag);
    if(text!=null)node.textContent=text;
    if(cls)node.className=cls;
    return node;
  }
  function action(label,fn,cls) {
    const b=el('button',label,cls);b.type='button';b.addEventListener('click',fn);return b;
  }
  function link(label,href) {
    const a=el('a',label,'record-link');a.href=href;return a;
  }
  function selectShot(mode) {
    stage.dataset.pose=mode;
    stage.dispatchEvent(new Event('posechange'));
  }
  const inspector=dialog.querySelector('.inspection');
  const picker=dialog.querySelector('.kit-picker');
  // The phone camera can use the strip between the selector and the current record.
  const panelHead=dialog.querySelector('.panel-head');
  function measureInspection(){
    if(stage.dataset.open!=='discipline' || stage.clientWidth>=stage.clientHeight)return;
    const bounds=stage.getBoundingClientRect(),top=Math.round(panelHead.getBoundingClientRect().bottom-bounds.top);
    const bottom=Math.round(body.getBoundingClientRect().top-bounds.top);
    if(bottom<=top || (Number(stage.dataset.shotTop)===top && Number(stage.dataset.shotBottom)===bottom))return;
    stage.dataset.shotTop=String(top);
    stage.dataset.shotBottom=String(bottom);
    stage.dispatchEvent(new Event('posechange'));
  }
  if(typeof ResizeObserver!=='undefined'){
    const observer=new ResizeObserver(measureInspection);
    for(const element of [stage,panelHead,body])observer.observe(element);
  }
  picker.addEventListener('change',()=>stage.querySelector('[data-kit="'+picker.value+'"]').click());
  const notes={
    cinema:[['Lighting the silhouette','勾勒人物輪廓'],['The warm panel behind the photographer separates hair and shoulders from the night street. Toggle it to compare.','攝影師身後的暖光勾勒髮絲與肩膀，令人物從夜街背景中突出。開關燈光即可比較。']],
    edit:[['Checking tonal separation','檢查明暗層次'],['Switch the handheld display to luminance to judge the performers against the background. The timeline keeps the original colour.','把手提顯示器切換為亮度預覽，比較表演者與背景的明暗層次。時間軸保留原來的色彩。']],
    model:[['Camera-tracked LED wall','攝影機追蹤 LED 牆'],['Move the camera between marks. Watch the waterfront shift behind the physical impeller as the LED wall updates its perspective.','在兩個機位之間切換。LED 牆會更新透視，留意實體葉輪後方的海濱景觀如何移動。']],
    mocap:[['Marker tracking','標記追蹤'],['One camera gives a direction to the wand. Add the second sightline to locate its reflective markers in 3D.','單台攝影機只能指出追蹤棒的方向。加上第二條視線，即可定位反光標記的三維位置。']],
    live:[['Show calling','現場調度'],['Call the mix cue over the radio, then check the green signal meters on the desk.','透過對講機發出混音提示，再查看控制台上的綠色訊號錶。']]
  };
  const equipmentNotes={
    cinema:[
      ['Rangefinder camera','旁軸相機','The optical viewfinder sits beside the lens.','光學觀景器位於鏡頭旁。'],
      ['LED panels','LED 燈板','The rear panel lights the photographer’s hair and shoulders.','後方的燈板照亮攝影師的髮絲和肩膀。']
    ],
    edit:[
      ['Timeline monitor','時間軸顯示器','The monitor shows the current frame above its edit tracks.','顯示器上方是當前畫格，下方是剪接軌道。'],
      ['Review tablet','預覽平板','The performer’s face stays visible in the handheld crop.','手持顯示器以近景顯示表演者的臉。']
    ],
    model:[
      ['LED cabinet','LED 箱體','The rear chassis supports the LED tiles that form the wall.','背面的框架支撐組成 LED 牆的顯示模組。'],
      ['Drawing slate','繪圖板','The operator checks the scene on the pen display.','操作員在繪圖板上檢視場景。'],
      ['Impeller turntable','葉輪轉台','The physical impeller provides a fixed reference in front of the moving background.','實體葉輪位於移動背景之前，提供固定的參照點。']
    ],
    mocap:[
      ['Marker wand','標記棒','The reflective markers form a rigid cluster the cameras can track.','反光標記組成固定形狀，供攝影機追蹤。'],
      ['Tracking sensors','追蹤感應器','Two sensors observe the same marker from different angles.','兩個感應器從不同角度觀測同一個標記。']
    ],
    live:[
      ['Production radio','製作對講機','The show caller sends the mix cue from this handset.','現場指揮透過對講機發出混音提示。'],
      ['Console faders','混音台推桿','Each fader sets the level of one channel in the mix.','每支推桿控制混音中一個聲道的音量。'],
      ['Signal meters','訊號錶','The green segments show which channels carry signal.','綠色燈格顯示哪些聲道有訊號。']
    ]
  };
  const projects={
    cinema:['project-angela-pang-growth','Angela Pang','彭家麗','LED-volume music video with Unreal Engine environments.','在 LED 虛擬影棚內拍攝，以 Unreal Engine 製作場景。'],
    edit:['project-parallel-phantasia','Parallel Phantasia','平行幻想','Live action, character animation and compositing for Otome Syndream.','乙女新夢的真人演出與動作捕捉角色在 MV 中同台。'],
    model:['vp-title','LED virtual stage','LED 虛擬影棚','LED-wall build, camera tracking and nDisplay calibration.','我搭建 LED 牆，並為 nDisplay 校準攝影機追蹤。'],
    mocap:['mocap-title','Virtual artist production','虛擬藝人製作','Motion capture and Unreal Engine rendering for live performance.','我把現場動作捕捉與 Unreal Engine 的即時角色渲染同步。'],
    live:['event-title','Live show systems','現場演出系統','Video routing, lighting control and Dante audio for live shows.','我在控制室統籌視訊、燈光提示及 Dante 音訊訊號。']
  };
  const demonstrations={
    cinema:{label:['Warm backlight','暖色背光'],initial:'on',options:[['off','Off','關'],['on','On','開']]},
    edit:{label:['Handheld preview','手提預覽'],initial:'luma',options:[['color','Colour','色彩'],['luma','Luminance','亮度']]},
    model:{label:['Camera mark','機位'],initial:'left',options:[['left','Left','左'],['right','Right','右']]},
    mocap:{label:['Sightlines','追蹤視線'],initial:'both',options:[['single','One','單條'],['both','Both','兩條']]},
    live:{label:['Mix cue','混音提示'],initial:'standby',options:[['standby','Standby','預備'],['go','Go','執行']]}
  };
  function inspect(view,previousDemo){
    const note=body.querySelector('.practice-note');
    if(!note)return;
    delete stage.dataset.demo;
    stage.dataset.inspection=view;
    const [title,technique]=notes[stage.dataset.skill];
    const work=view==='work';
    stage.style.setProperty('--inspection-poster','url("'+new URL('media/main-street/'+stage.dataset.skill+'-'+view+'.webp?v=street-studio-2',asset).href+'")');
    for(const child of body.children)child.hidden=child===note ? work : !work;
    if(view==='equipment'){
      const items=el('ul',null,'equipment-list');
      const selected=stage.dataset.equipmentItem ?? (stage.dataset.skill==='live' ? '1' : '0');
      stage.dataset.equipmentItem=selected;
      const equipment=equipmentNotes[stage.dataset.skill];
      const purpose=el('p',tr(...equipment[selected].slice(2)));
      purpose.setAttribute('aria-live','polite');
      for(const [index,[en,zh,description,descriptionZh]] of equipment.entries()){
        const label=tr(en,zh);
        const row=el('li'),button=el('button',label);button.type='button';
        button.dataset.item=String(index);button.setAttribute('aria-pressed',String(button.dataset.item===selected));
        button.addEventListener('click',()=>{
          stage.dataset.equipmentItem=button.dataset.item;
          purpose.textContent=tr(description,descriptionZh);
          for(const other of items.querySelectorAll('button'))other.setAttribute('aria-pressed',String(other===button));
          stage.dispatchEvent(new Event('recordchange'));
        });
        row.append(button);items.append(row);
      }
      note.replaceChildren(items,purpose);
    }else{
      delete stage.dataset.equipmentItem;
      note.replaceChildren(el('h3',tr(...title)),el('p',tr(...technique)));
    }
    const demo=demonstrations[stage.dataset.skill];
    if(view==='technique' && demo){
      const group=el('div',null,'technique-control');
      group.setAttribute('role','group');
      group.setAttribute('aria-label',tr(...demo.label));
      group.append(el('span',tr(...demo.label)));
      function choose(value){
        stage.dataset.demo=value;
        for(const button of group.querySelectorAll('button'))button.setAttribute('aria-pressed',String(button.value===value));
      }
      for(const [value,en,zh] of demo.options){
        const button=action(tr(en,zh),()=>{
          choose(value);
          stage.dispatchEvent(new Event('recordchange'));
        });
        button.value=value;
        group.append(button);
      }
      choose(demo.options.some(([value])=>value===previousDemo) ? previousDemo : demo.initial);
      note.append(group);
    }
    if(!work){
      const [record,en,zh]=projects[stage.dataset.skill];
      note.append(link(tr(en,zh)+' →',files.missions+'#'+record));
    }
    for(const button of inspector.children)button.setAttribute('aria-pressed',String(button.dataset.inspection===view));
    stage.dispatchEvent(new Event('recordchange'));
  }
  for(const button of inspector.children)button.addEventListener('click',()=>inspect(button.dataset.inspection));
  function flipHud(){
    const hidden=stage.toggleAttribute('data-clean');
    stage.querySelector('.eye').setAttribute('aria-pressed',String(hidden));
    stage.dispatchEvent(new Event('recordchange'));
  }
  stage.querySelector('.eye').addEventListener('click',flipHud);
  const wide=matchMedia('(orientation:landscape)');
  function present(){
    const modal=!wide.matches;
    if(dialog.open && dialog.matches(':modal')!==modal)dialog.close();
    if(!dialog.open){if(modal)dialog.showModal();else dialog.show();}
  }
  wide.addEventListener('change',()=>{if(dialog.open)present();});
  function navigate(key,record='') {
    const fragment=(hashes[key]||key)+(record?'/'+encodeURIComponent(record):'');
    if(location.hash.slice(1)!==fragment){
      if(current==='discipline' && key===current)history.replaceState({from:history.state?.from},'','#'+fragment);
      else history.pushState({from:current||'lobby'},'','#'+fragment);
    }
    renderRoute();
  }
  function back(){
    if(history.state?.from==='lobby')history.back();
    else {history.replaceState(null,'','#lobby');renderRoute();}
  }
  stage.querySelectorAll('[data-panel]').forEach(b=>b.addEventListener('click',()=>{lastControl=b;navigate(b.dataset.panel,b.dataset.record);}));
  dialog.querySelector('.close').addEventListener('click',back);
  dialog.addEventListener('cancel',e=>{e.preventDefault();back();});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && dialog.open && !dialog.matches(':modal')){back();return;}
    if(e.altKey||e.metaKey||e.ctrlKey||dialog.open||e.target.matches('input,select,textarea'))return;
    if(e.key==='Escape'&&stage.hasAttribute('data-clean'))flipHud();
  });
  function records(source){
    return [...source.querySelectorAll('section.section[aria-labelledby]')].filter(s=>s.querySelector('h2')&&!s.querySelector('#work-index-title'));
  }
  function showWorkList(source){
    const all=records(source);
    const credits=all.find(s=>s.getAttribute('aria-labelledby')==='credits-title');
    body.append(el('h3',tr('Production case studies','製作案例'),'list-title'));
    const list=el('div',null,'record-list project-list');
    all.filter(section=>section!==credits).forEach(section=>{
      const heading=section.querySelector('h2');
      const button=link(heading.textContent,files.missions+'#'+heading.id);
      const original=section.querySelector('img');
      if(original){
        const preview=original.cloneNode();
        preview.sizes='96px';preview.alt='';preview.loading='lazy';
        button.prepend(preview);
      }
      list.append(button);
    });
    body.append(list);
    if(credits){
      body.append(el('h3',tr('Music videos','音樂錄像'),'list-title'));
      const gallery=el('div',null,'screen-credits');
      for(const project of credits.querySelectorAll('[data-project]')){
        const feature=link('',files.missions+'#'+project.id);feature.className='project-feature';
        const photo=project.querySelector('img').cloneNode();
        photo.alt='';photo.sizes='(max-width: 600px) 45vw, 240px';
        feature.append(photo,el('strong',project.dataset.project));gallery.append(feature);
      }
      body.append(gallery);
    }
  }
  function showRecord(section) {
    const copy=section.cloneNode(true);
    copy.querySelectorAll('img').forEach(img=>img.loading='lazy');
    body.append(copy);
  }
  function tree(source) {
    const filters=[...source.querySelectorAll('[data-skill-filter]')].filter(b=>b.dataset.skillFilter!=='all');
    const cards=[...source.querySelectorAll('[data-skill-card]')];
    const branches={
      vp:['layer',16,17], capture:['target',13,48], media:['frame',19,78],
      events:['news',81,17], software:['review',87,48], ai:['gem',81,78]
    };
    const types={Software:'軟件',Hardware:'硬件',Workflow:'流程',Infrastructure:'基建',Craft:'製作工藝',AI:'AI'};
    const initial={cinema:'media',edit:'media',model:'vp',mocap:'capture',live:'events'};
    const map=dialog.querySelector('.skill-map');
    map.hidden=false;map.classList.remove('expanded','collapsed');
    map.innerHTML='<svg class="branch-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>';
    const lines=map.firstElementChild;
    const root=action(null,()=>{
      if(!map.classList.contains('expanded')){
        const collapsed=map.classList.toggle('collapsed');
        root.setAttribute('aria-expanded',String(!collapsed));
        return;
      }
      for(const child of map.querySelectorAll('.type-node, .type-edge'))child.remove();
      map.classList.remove('expanded');root.removeAttribute('aria-label');
      root.setAttribute('aria-expanded','true');root.lastChild.textContent=tr('Practice','創作實務');
      map.querySelector('.branch-node[aria-pressed=true]')?.focus();
    },'tree-root');
    root.title=tr('Show or hide branches','顯示或隱藏分支');
    root.setAttribute('aria-expanded','true');
    root.innerHTML=`<svg aria-hidden="true"><use href="${asset}lobby-icons.svg#tree"></use></svg>`;
    root.append(el('span',tr('Practice','創作實務')));map.append(root);
    body.innerHTML='<h3 class="branch-name"></h3><nav class="tree-types"></nav><div class="tree-leaves"></div><div class="node-detail" aria-live="polite"><img alt=""><div><strong></strong><p></p></div></div>';
    const groups=body.querySelector('.tree-types'), leaves=body.querySelector('.tree-leaves');
    const detail=body.querySelector('.node-detail');
    groups.setAttribute('aria-label',tr('Tool types','工具類型'));
    function select(button){
      for(const peer of button.parentElement.querySelectorAll(button.classList.contains('branch-node')?'.branch-node':':scope > button'))
        peer.setAttribute('aria-pressed',String(peer===button));
    }
    function showTools(members){
      leaves.replaceChildren();
      for(const card of members){
        const key=card.dataset.skillName, name=card.querySelector('.skill-name').textContent;
        const img=el('img');img.alt='';img.src=new URL('skill-icons/'+window.skillVisuals[key].icon,asset);
        const leaf=action(name,()=>{
          select(leaf);
          detail.querySelector('img').src=img.src;detail.querySelector('strong').textContent=name;
          detail.querySelector('p').textContent=card.dataset.detail;
        });
        leaf.prepend(img);leaves.append(leaf);
      }
      leaves.firstElementChild?.click();
    }
    function expand(){
      map.classList.add('expanded');root.removeAttribute('aria-expanded');
      root.lastChild.textContent=tr('‹ All branches','‹ 全部分支');
      root.setAttribute('aria-label',root.lastChild.textContent);
      const members=[...groups.children];
      members.forEach((group,i)=>{
        const x=i%2===0?19:81, rows=Math.ceil(members.length/2);
        const y=rows===1?50:20+60*Math.floor(i/2)/(rows-1);
        const edge=document.createElementNS(lines.namespaceURI,'path');
        edge.setAttribute('d',`M 50 54 Q 50 ${y} ${x} ${y}`);edge.setAttribute('pathLength','1');
        edge.classList.add('type-edge');edge.classList.toggle('active',group.getAttribute('aria-pressed')==='true');
        edge.style.setProperty('--grow-delay',i*26+'ms');lines.append(edge);
        const node=action(group.textContent,()=>{group.click();},'type-node');
        node.setAttribute('aria-pressed',group.getAttribute('aria-pressed'));
        node.style.left=x+'%';node.style.top=y+'%';node.style.setProperty('--grow-delay',i*26+'ms');map.append(node);
      });
      root.focus({preventScroll:true});
    }
    let initializing=true;
    for(const [index,filter] of filters.entries()){
      const branch=filter.dataset.skillFilter,label=filter.textContent.trim();
      const [symbol,x,y]=branches[branch];
      const line=document.createElementNS(lines.namespaceURI,'path');
      const side=x<50?-1:1;
      line.style.setProperty('--grow-delay',index*26+'ms');
      line.setAttribute('pathLength','1');
      line.setAttribute('d',`M 50 54 H ${50+side*9} L ${50+side*22} ${y} H ${x}`);
      lines.append(line);
      const button=action(null,()=>{
        select(button);
        for(const edge of lines.children)edge.classList.toggle('active',edge===line);
        body.querySelector('.branch-name').textContent=label;
        groups.replaceChildren();
        const byType=new Map();
        for(const card of cards.filter(c=>c.dataset.groups.split(/\s+/).includes(branch))){
          const type=window.skillVisuals[card.dataset.skillName]?.type;
          if(!type)continue;
          if(!byType.has(type))byType.set(type,[]);
          byType.get(type).push(card);
        }
        for(const [type,members] of byType){
          const group=action(zh?types[type]:type,()=>{
            select(group);showTools(members);
            const typeEdges=lines.querySelectorAll('.type-edge');
            map.querySelectorAll('.type-node').forEach((peer,i)=>{
              const chosen=peer.textContent===group.textContent;
              peer.setAttribute('aria-pressed',String(chosen));typeEdges[i].classList.toggle('active',chosen);
            });
          });
          groups.append(group);
        }
        groups.firstElementChild?.click();
        body.scrollTop=0;
        if(!initializing)expand();
      },'branch-node');
      button.dataset.branch=branch;button.style.setProperty('--grow-delay',index*26+'ms');button.style.left=x+'%';button.style.top=y+'%';
      button.innerHTML=`<i><svg aria-hidden="true"><use href="${asset}lobby-icons.svg#${symbol}"></use></svg></i>`;
      button.append(el('span',label));map.append(button);
    }
    map.querySelector('[data-branch="'+(initial[stage.dataset.skill]||'vp')+'"]').click();
    initializing=false;
  }
  async function renderRoute(restore) {
    const id=++revision;
    const [raw,encoded='']=location.hash.slice(1).split('/');
    let record='';
    try{record=decodeURIComponent(encoded);}catch{}
    const key=raw==='event'?'missions':['lobby','camera','scout'].includes(raw)?'lobby':Object.hasOwn(destinations,raw)?destinations[raw]:Object.hasOwn(panels,raw)?raw:entry;
    if(raw==='event')record='vp-title';
    else if(raw && !Object.hasOwn(panels,raw) && !Object.hasOwn(destinations,raw) && entry==='missions')record=raw;
    const nextView=(['work','technique','equipment'].includes(restore?.inspection) && restore.inspection) || (key==='discipline' && current==='discipline' ? stage.dataset.inspection : 'work');
    if(dialog.open && key==='lobby'){
      const exit=animatePanel(false);
      if(exit)await exit;
      if(id!==revision)return;
    }
    inspector.hidden=true;delete stage.dataset.inspection;delete stage.dataset.demo;
    dialog.querySelector('.skill-map').hidden=true;
    stage.toggleAttribute('data-tree',key==='skills' && record!=='catalogue');
    dialog.dispatchEvent(new Event('panelchange'));
    if(sceneControls.parentNode!==stage){sceneControls.hidden=true;stage.append(sceneControls);}
    stage.querySelectorAll('[data-kit]').forEach(b=>b.setAttribute('aria-expanded',String(key==='discipline' && b.dataset.kit===record)));
    if(key==='lobby'){
      if(dialog.open)dialog.close();
      stage.removeAttribute('data-open');stage.dispatchEvent(new Event('posechange'));
      stage.dispatchEvent(new Event('recordchange'));
      if(current)(lastControl.isConnected?lastControl:focusReturn).focus({preventScroll:true});current='';return;
    }
    const kit=key==='discipline' && [...stage.querySelectorAll('[data-kit]')].find(b=>b.dataset.kit===record);
    if(key==='discipline' && !kit){history.replaceState(null,'','#lobby');return renderRoute();}
    if(key==='missions')picker.value='';
    if(kit){
      if(stage.dataset.skill!==kit.dataset.kit)delete stage.dataset.equipmentItem;
      stage.dataset.skill=kit.dataset.kit;picker.value=kit.dataset.kit;
      stage.style.setProperty('--kit-poster','url("'+new URL('media/main-street/'+kit.dataset.kit+'.webp?v=street-studio-2',asset).href+'")');
      stage.querySelectorAll('[data-kit]').forEach(b=>b.classList.toggle('equipped',b===kit));
    }
    current=key;stage.dataset.open=key;stage.removeAttribute('data-clean');stage.querySelector('.eye').setAttribute('aria-pressed','false');
    dialog.querySelector('h2').textContent=kit?kit.getAttribute('aria-label'):panels[key];
    body.replaceChildren();stage.dispatchEvent(new Event('recordchange'));body.removeAttribute('aria-busy');body.scrollTop=0;
    present();
    dialog.querySelector('h2').focus({preventScroll:true});
    animatePanel(true);
    if(kit)selectShot('turn');
    else if(panelShots[key])selectShot(panelShots[key]);
    else stage.dispatchEvent(new Event('posechange'));
    const actions=el('div',null,'record-list');
    try {
      if(['missions','story','skills','contact','archive','news','discipline'].includes(key)){
        const sourceKey={archive:'contact',news:'lobby',discipline:'missions'}[key]||key;
        body.setAttribute('aria-busy','true');
        const source=await dataFor(sourceKey);
        if(id!==revision)return;
        body.removeAttribute('aria-busy');
        if(kit){
          const section=records(source).find(item=>item.getAttribute('aria-labelledby')===kit.dataset.case);
          if(!section)throw Error('Missing discipline record');
          const [projectId,en,zh,summary,summaryZh]=projects[kit.dataset.kit];
          const project=source.getElementById(projectId);
          const photo=(project?.closest('article') || section).querySelector('img')?.cloneNode();
          const preview=link('',files.missions+'#'+projectId);
          preview.className='discipline-record';
          if(photo){
            photo.loading='eager';photo.alt='';
            // Use the source that covers the rendered card at the visitor's pixel density.
            photo.sizes=kit.dataset.kit==='mocap'
              ? '(orientation:portrait) 132vw, min(37vw, 600px)'
              : '(orientation:portrait) calc(100vw - 20px), clamp(295px, 29vw, 490px)';
            const frame=el('div',null,'record-image');frame.append(photo);preview.append(frame);
          }
          const caption=el('div',null,'record-caption');
          caption.append(el('h3',tr(en,zh)),el('p',tr(summary,summaryZh)));
          preview.append(caption,el('span',tr('View project →','查看作品 →'),'project-cta'));
          body.append(preview,action(tr('Explore skill tree','探索技能樹'),()=>navigate('skills'),'discipline-skills'));
          body.append(el('article',null,'practice-note'));
          if(nextView==='equipment' && Array.isArray(equipmentNotes[record][restore?.item]))stage.dataset.equipmentItem=restore.item;
          inspector.hidden=false;inspect(nextView || 'work',restore?.demo);
          if(restore?.project && document.activeElement===dialog.querySelector('h2')){
            const origin=[...body.querySelectorAll('a[href]')].find(a=>a.href===restore.project && !a.closest('[hidden]'));
            origin?.focus();
          }
          return;
        }
        if(key==='skills'){
          if(record==='catalogue'){
            body.append(action(tr('‹ Skill tree','‹ 技能樹'),()=>navigate('skills'),'record-back'));
            showRecord(source.querySelector('[data-skillset]'));
            document.dispatchEvent(new Event('catalogueopen'));
          } else {
            tree(source);
            body.append(action(tr('Search the tool catalogue','搜尋工具目錄'),()=>navigate('skills','catalogue'),'tool-index'));
          }
          return;
        }
        if(key==='missions'){
          const section=record && (records(source).find(s=>s.querySelector('h2').id===record||s.id===record) || [...source.querySelectorAll('[data-project]')].find(project=>project.id===record));
          if(section){
            const origin=history.state?.from==='discipline' && stage.querySelector('.rail .equipped');
            body.append(origin ? action('‹ '+origin.getAttribute('aria-label'),()=>history.back(),'record-back')
              : action(tr('‹ Selected work','‹ 精選作品'),()=>navigate('missions'),'record-back'));
            if(section.dataset.project)dialog.querySelector('h2').textContent=section.dataset.project;
            showRecord(section);
            if(section.dataset.project)body.append(link(tr('All screen credits','全部影像作品'),files.missions+'#credits-title'));
            body.append(action(tr('Contact & downloads','聯絡及下載'),()=>navigate('contact'),'tool-index'));
          }
          else showWorkList(source);
        } else if(key==='archive' || key==='contact'){
          dialog.querySelector('h2').textContent=panels.contact;
          const emails=source.querySelectorAll('a[href^="mailto:"]');
          const emailList=el('div',null,'record-list');
          for(const a of emails){
            const contact=link(a.textContent.trim(),a.getAttribute('href'));
            const label=a.href.includes('imaginedivision.com')?'Imagine Division':tr('Portfolio enquiries','作品及合作查詢');
            contact.prepend(el('small',label));emailList.append(contact);
          }
          body.append(el('h3',tr('Get in touch','聯絡方法'),'list-title'),emailList);
          for(const a of source.querySelectorAll('a[href*=".pdf"], a[href^="https://github.com/"]')){
            actions.append(link(a.textContent.trim(),a.getAttribute('href')));
          }
          actions.append(link(tr('Shareable links page','個人連結頁'),'links/'));
          body.append(el('h3',tr('Documents & profile','文件及個人連結'),'list-title'),actions);
          for(const section of records(source).slice(1))showRecord(section);
        } else if(key==='news'){
          const sections=records(source);
          for(const section of sections)showRecord(section);
          if(!sections.length)body.append(el('p',tr('The Main street lobby is open.','街景大廳已開放。')));
        } else {
          for(const section of records(source))showRecord(section);
          if(key==='story'){
            actions.append(action(tr('Creative practice','創作實務'),()=>navigate('news')),
              action(tr('Contact & downloads','聯絡及下載'),()=>navigate('contact')));
            body.append(actions);
          }
        }
      } else {
        sceneControls.hidden=false;body.append(sceneControls);
        const locale=zh?'../':'zh-hk/';
        body.append(link(zh?'English':'繁體中文',locale+(files[entry]||'index.html')+location.search+'#settings'));
      }
    }catch(error){
      if(id!==revision)return;
      body.removeAttribute('aria-busy');body.replaceChildren(el('p',tr('This file could not be loaded.','未能載入此檔案。')),action(tr('Retry','重試'),renderRoute));
      console.warn('Lobby record unavailable',error);
    }
  }
  body.addEventListener('click',event=>{
    const a=event.target.closest('a[href]');
    if(!a || a.target || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
    const page=Object.entries(files).find(([,file])=>new URL(file,location.href).pathname===a.pathname && a.origin===location.origin);
    if(page){
      event.preventDefault();
      if(current==='discipline')history.replaceState({...history.state,project:a.href,inspection:stage.dataset.inspection,item:stage.dataset.equipmentItem,demo:stage.dataset.demo},'');
      navigate(page[0],a.hash.slice(1));
    }
  });
  window.addEventListener('hashchange',()=>renderRoute(history.state));
  renderRoute();
})();
