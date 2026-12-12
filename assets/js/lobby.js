(() => {
  const stage=document.querySelector('.rooftop');
  if (!stage) return;
  const zh=document.documentElement.lang.startsWith('zh'), tr=(en,tc)=>zh?tc:en;
  const entry=stage.dataset.entry, dialog=stage.querySelector('dialog'), body=dialog.querySelector('.panel-body');
  const sceneControls=stage.querySelector('[data-scene-controls]'), focusReturn=stage.querySelector('.work-index');
  const asset=new URL('../',document.currentScript.src);
  const files={missions:'work.html',story:'about.html',skills:'skillset.html',contact:'contact.html',lobby:'index.html'};
  const panels={
    missions:tr('All projects','全部作品'), skills:tr('Skill tree','技能樹'),
    story:tr('Profile','個人簡介'), contact:tr('Contact & downloads','聯絡及下載'),
    archive:tr('Downloads & links','下載及連結'), discipline:tr('Discipline','製作範疇'),
    news:tr('How I work','我的製作方式'), settings:tr('Settings','設定')
  };
  const hashes={missions:'work',story:'profile',archive:'downloads',news:'practice'};
  const destinations=Object.fromEntries(Object.entries(hashes).map(([key,hash])=>[hash,key]));
  const panelShots={missions:'lean',story:'gaze',contact:'gaze',archive:'rear',news:'turn'};
  // The HTML is the portfolio. Adapt native disclosures to the tree's
  // selectable controls once, before caching either local or fetched pages.
  function getRecords(source){
    if(!source)throw Error('Missing portfolio section');
    const fragment=document.createDocumentFragment();
    fragment.append(...source.childNodes);
    for(const item of fragment.querySelectorAll('details[data-skill-card]')){
      const card=el('button',null,'skill-card');
      card.type='button';
      Object.assign(card.dataset,item.dataset,{detail:item.querySelector('p').textContent});
      card.append(...item.querySelector('summary').childNodes);
      item.replaceWith(card);
    }
    return fragment;
  }
  const pages=new Map([[entry,Promise.resolve(getRecords(stage.records))]]);
  delete stage.records;
  let revision=0, lastControl=focusReturn, current='';
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  let panelAnimation;
  function animatePanel(enter){
    panelAnimation?.cancel();
    if(reduced.matches || stage.hasAttribute('data-motion-paused'))return;
    const slide=current==='missions'?'26px 0':current==='story'?'-12px 0':'0 16px';
    const folded={opacity:0,translate:wide.matches?slide:'0 24px'};
    const visible={opacity:1,translate:'0 0'};
    panelAnimation=dialog.animate(enter?[folded,visible]:[visible,folded],{
      duration:enter?260:110,easing:enter?'cubic-bezier(.16,1,.3,1)':'ease-in',fill:'backwards'
    });
    return panelAnimation.finished.catch(()=>{});
  }
  function dataFor(key) {
    if (!pages.has(key)) {
      const task=fetch(files[key]).then(response=>{
        if (!response.ok) throw Error(response.status);
        return response.text();
      }).then(html=>getRecords(new DOMParser().parseFromString(html,'text/html').querySelector('#record-source')))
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
  let cueId=0;
  function react(name){
    if(reduced.matches || stage.hasAttribute('data-motion-paused'))return;
    stage.dataset.reaction=name+':'+(++cueId);
    stage.dispatchEvent(new Event('posechange'));
  }
  stage.addEventListener('featurechange',e=>react(e.detail));
  stage.addEventListener('click',event=>{
    const b=event.target.closest('button');
    if(!b)return;

    if(b.matches('[data-camera],.cycle-camera,.reset-camera'))react(stage.dataset.camera==='auto'?'lobby':stage.dataset.camera);
    if(b.matches('.branch-node,.tree-root,.branch-pager button,.tree-types button'))react('branch');
    if(b.matches('.tree-leaves button,[data-skill-card]'))react('node');
  });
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
    // A resize event can fire before 100dvh settles. A paused renderer has
    // no next frame to correct a stale drawing buffer after rotation.
    const observer=new ResizeObserver(entries=>{
      measureInspection();
      if(entries.some(entry=>entry.target===stage))stage.dispatchEvent(new Event('posechange'));
    });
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
    stage.style.setProperty('--inspection-poster','url("'+new URL('media/main-street/'+stage.dataset.skill+'-'+view+'.webp?v=street-studio-5',asset).href+'")');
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
  stage.querySelector('.remove-kit').addEventListener('click',()=>{
    const equipped=stage.querySelector('.rail .equipped');
    equipped?.classList.remove('equipped');
    delete stage.dataset.skill;
    delete stage.dataset.equipmentItem;
    stage.style.removeProperty('--kit-poster');
    stage.dispatchEvent(new Event('recordchange'));
    equipped?.focus({preventScroll:true});
  });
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
      if(current==='missions' && key===current && record && body.querySelector('.project-actions'))history.replaceState(history.state,'','#'+fragment);
      else if(current==='discipline' && key===current)history.replaceState({from:history.state?.from},'','#'+fragment);
      else history.pushState({from:current||'lobby',fromList:!!body.querySelector('.work-filters')},'','#'+fragment);
    }
    renderRoute();
  }
  function back(){
    if(history.state?.from==='lobby')history.back();
    else {history.replaceState(null,'','#lobby');renderRoute();}
  }
  stage.querySelectorAll('[data-panel]').forEach(b=>b.addEventListener('click',()=>{lastControl=b;navigate(b.dataset.panel,b.dataset.record);}));
  dialog.querySelector('.close').addEventListener('click',back);
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog || !dialog.matches(':modal') || current==='discipline' || stage.hasAttribute('data-tree'))return;
    const bounds=dialog.getBoundingClientRect();
    if(event.clientY<bounds.top || event.clientY>bounds.bottom || event.clientX<bounds.left || event.clientX>bounds.right)back();
  });
  dialog.addEventListener('cancel',e=>{e.preventDefault();back();});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && dialog.open && !dialog.matches(':modal')){back();return;}
    if(e.altKey||e.metaKey||e.ctrlKey||dialog.open||e.target.matches('input,select,textarea'))return;
    if(e.key==='Escape'&&stage.hasAttribute('data-clean'))flipHud();
  });
  function records(source){
    return [...source.querySelectorAll('section.section[aria-labelledby]')].filter(s=>s.querySelector('h2')&&!s.querySelector('#work-index-title'));
  }
  // Keep the filter and scroll position on the list's own history entry.
  function showWorkList(source,restore){
    const all=records(source);
    const credits=all.find(s=>s.getAttribute('aria-labelledby')==='credits-title');
    const list=el('div',null,'record-list project-list');
    for(const section of all){
      if(section===credits)continue;
      const heading=section.querySelector('h2');
      const button=link('',files.missions+'#'+heading.id);
      const original=section.querySelector('img');
      if(original){
        const preview=original.cloneNode();
        preview.sizes='96px';preview.alt='';preview.loading='lazy';
        button.append(preview);
      }
      button.append(el('strong',heading.textContent));
      list.append(button);
    }
    const gallery=el('div',null,'screen-credits');
    for(const project of credits.querySelectorAll('[data-project]')){
      const feature=link('',files.missions+'#'+project.id);feature.className='project-feature';
      const photo=project.querySelector('img').cloneNode();
      photo.alt='';photo.sizes='(max-width: 600px) 45vw, 240px';
      feature.append(photo,el('strong',project.dataset.project));gallery.append(feature);
    }
    const filters=el('div',null,'work-filters');
    filters.setAttribute('role','group');
    filters.setAttribute('aria-label',tr('Filter projects','篩選作品'));
    const casesTitle=el('h3',tr('Case studies','製作案例'),'list-title');
    const videoTitle=el('h3',tr('Music videos','音樂錄像'),'list-title');
    const select=index=>{
      [...filters.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
      list.hidden=index===2;
      gallery.hidden=index===1;
      videoTitle.hidden=casesTitle.hidden=index!==0;
      body.scrollTop=0;
    };
    [tr('All','全部'),casesTitle.textContent,videoTitle.textContent].forEach((label,i)=>{
      const b=action(label,()=>{
        select(i);
        history.replaceState({...history.state,filter:i,origin:null},'');
        react(i===1?'previous':i===2?'next':'node');
      });
      b.append(el('span',[list.childElementCount+gallery.childElementCount,list.childElementCount,gallery.childElementCount][i]));
      filters.append(b);
    });
    body.append(filters,casesTitle,list,videoTitle,gallery);
    select(restore?.filter||0);
    if(restore?.origin){
      body.scrollTop=restore.scroll;
      [...body.querySelectorAll('a')].find(a=>a.hash===restore.origin)?.focus({preventScroll:true});
    }
  }
  function copyControl(value,label){
    let timer;
    const button=action(label,async()=>{
      if(!await stage.copyText(value,button))return;
      button.textContent=tr('Copied','已複製');
      clearTimeout(timer);
      timer=setTimeout(()=>button.textContent=label,1800);
    },'copy-value');
    button.setAttribute('aria-live','polite');
    button.setAttribute('aria-label',label);
    button.title=value;
    return button;
  }
  function showRecord(section) {
    const copy=section.cloneNode(true);
    if(current==='missions'){
      // Show the production still with its title before the longer case notes.
      const heading=copy.querySelector('.split-copy h2');
      const figure=copy.querySelector('.split > figure');
      if(heading && figure)heading.after(figure);
    }
    copy.querySelectorAll('img').forEach(img=>img.loading='lazy');
    body.append(copy);
  }
  function tree(source,saved) {
    const filters=[...source.querySelectorAll('[data-skill-filter]')].filter(b=>b.dataset.skillFilter!=='all');
    const cards=[...source.querySelectorAll('[data-skill-card]')];
    const branches={
      vp:['cube','virtual-production-led-stage',-46],
      capture:['capture','motion-capture-vtuber-stage',-90],
      media:['cut','project-parallel-phantasia',-134],
      events:['broadcast','events-production-control-room',46],
      software:['terminal','virtual-production-vcam-controller',90],
      ai:['spark','project-dopamine',134]
    };
    const labels={All:'全部',Software:'軟件',Hardware:'硬件',Workflow:'流程',Infrastructure:'基建',Craft:'製作工藝',AI:'AI'};
    const initial={cinema:'media',edit:'media',model:'vp',mocap:'capture',live:'events'};
    const map=dialog.querySelector('.skill-map');
    const icon=name=>`<svg aria-hidden="true"><use href="${asset}lobby-icons.svg?v=tree-1#${name}"></use></svg>`;
    const two=n=>String(n).padStart(2,'0');
    const point=(angle,r=40)=>{
      const a=angle*Math.PI/180;
      return [50+r*Math.sin(a),50-r*Math.cos(a)];
    };
    const arc=(a,b,r)=>`M${point(a,r)} A${r} ${r} 0 0 1 ${point(b,r)}`;
    const tools=cards.map(card=>({
      key:card.dataset.skillName, label:card.querySelector('.skill-name').textContent.trim(),
      groups:card.dataset.groups.split(/\s+/), detail:card.dataset.detail,...window.skillVisuals[card.dataset.skillName]
    }));
    const featured={vp:'Unreal Engine',capture:'Rokoko',media:'DaVinci Resolve',events:'Resolume Arena',software:'Python',ai:'ComfyUI'};
    const paths=filters.map(filter=>{
      const id=filter.dataset.skillFilter;
      const [symbol,photo,angle]=branches[id];
      const members=tools.filter(tool=>tool.groups.includes(id));
      members.sort((a,b)=>Number(b.key===featured[id])-Number(a.key===featured[id]));
      const types=[...new Set(members.map(tool=>tool.type))];
      return {id,label:filter.textContent.trim(),symbol,photo,angle,members,types};
    });
    const order=paths.map((path,i)=>i).sort((a,b)=>paths[a].angle-paths[b].angle);
    // Each satellite corresponds to one of this branch's filters.
    const satellites=({angle,types})=>types.map((_,i)=>{
      const bias=Math.abs(angle)<60?Math.sign(angle)*-16:0;
      const a=angle+bias+(i-(types.length-1)/2)*6.4;
      const [x,y]=point(a,27.2);
      return `<g class="orbit-link"><path d="M${point(angle,37)} L${point(a,30.4)} L${x} ${y}"/>
        <rect x="${x-.72}" y="${y-.72}" width="1.44" height="1.44" transform="rotate(45 ${x} ${y})"/>
        <circle class="orbit-target" cx="${x}" cy="${y}" r="1.55"/></g>`;
    }).join('');
    const ticks=Array.from({length:120},(_,i)=>{
      const a=i*3;
      return `M${point(a,43)} L${point(a,i%5?43.55:44.6)}`;
    }).join(' ');
    const junctions=[-158,-112,-68,-23,23,68,112,158].map(a=>{
      const [x,y]=point(a);
      return `<rect x="${x-.62}" y="${y-.62}" width="1.24" height="1.24" transform="rotate(45 ${x} ${y})"/>`;
    }).join('');
    map.hidden=false;
    map.innerHTML=`
      <svg class="branch-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <circle class="orbit-line" cx="50" cy="50" r="40"/>
        <path class="orbit-ticks" d="${ticks}"/>
        <path class="orbit-trim" d="${[-138,-94,-50,42,86,130].map(a=>arc(a,a+8,43)).join(' ')}"/>
        <path class="orbit-inner" d="${[-136,44].map(a=>arc(a,a+92,33)).join(' ')}"/>
        <path class="orbit-trim" d="${[-109,71].map(a=>arc(a,a+38,33)).join(' ')}"/>
        <g class="orbit-pins">${junctions}</g>
        ${paths.map(({angle},i)=>`<g class="orbit-path">
          <path d="${arc(angle-21,angle+21,40)}" pathLength="1"/>
          <path d="${arc(angle-10,angle+10,45.2)}"/>
          <path class="orbit-echo" d="${arc(angle-13,angle+13,33)}"/>
          ${satellites(paths[i])}
        </g>`).join('')}
      </svg>
      <div class="orbit-crest" aria-hidden="true"><i></i><i></i><i></i></div>`;
    const edges=map.querySelectorAll('.orbit-path');
    const count=dialog.querySelector('.tree-count');
    count.replaceChildren(el('span',two(paths.length)+tr(' branches  /  ',' 分支  /  ')),tools.length+tr(' skills',' 技能'));
    body.innerHTML=`
      <div class="branch-banner">
        <img alt="" draggable="false">
        <div class="branch-caption">
          <span class="branch-id"></span>
          <h3 class="branch-name"></h3>
        </div>
        <div class="branch-pager"></div>
      </div>
      <nav class="tree-types" aria-label="${tr('Tool types','工具類型')}"></nav>
      <div class="tree-leaves" role="group" aria-label="${tr('Skills','技能')}"></div>
      <section class="node-detail" aria-live="polite" aria-atomic="true">
        <div class="skill-readout">
          <strong></strong>
          <span class="skill-score"><small>LV.</small><b></b><small>/100</small></span>
        </div>
        <div class="skill-track" aria-hidden="true"></div>
        <p></p>
      </section>`;
    const groups=body.querySelector('.tree-types'),leaves=body.querySelector('.tree-leaves');
    const detail=body.querySelector('.node-detail'),banner=body.querySelector('.branch-banner');
    const catalogue=action(null,()=>navigate('skills','catalogue'),'tool-index');
    catalogue.innerHTML=icon('search')+'<span>'+tr('Search all skills','搜尋全部技能')+'</span>'+icon('fast');
    body.append(catalogue);
    let index=0,type='All',chosen;
    function press(buttons,active){
      buttons.forEach(button=>button.setAttribute('aria-pressed',String(button===active)));
    }
    function reveal(container,button){
      const box=button.getBoundingClientRect(),frame=container.getBoundingClientRect();
      if(box.left<frame.left)container.scrollLeft+=box.left-frame.left;
      if(box.right>frame.right)container.scrollLeft+=box.right-frame.right;
    }
    const tip=el('div',null,'tool-tip');
    tip.setAttribute('aria-hidden','true');tip.hidden=true;dialog.append(tip);
    dialog.addEventListener('panelchange',()=>tip.remove(),{once:true});
    function showTip(leaf){
      tip.hidden=false;
      tip.textContent=leaf.getAttribute('aria-label');
      const box=leaf.getBoundingClientRect(),half=tip.offsetWidth/2;
      tip.style.left=Math.min(innerWidth-half-8,Math.max(half+8,box.left+box.width/2))+'px';
      tip.style.top=box.top-6+'px';
    }
    leaves.addEventListener('scroll',()=>tip.hidden=true);
    body.onscroll=()=>tip.hidden=true;
    function chooseTool(tool,button){
      chosen=tool;
      press(leaves.querySelectorAll('button'),button);
      reveal(leaves,button);
      detail.querySelector('strong').textContent=tool.label;
      detail.querySelector('p').textContent=tool.detail;
      detail.querySelector('b').textContent=tool.level;
      detail.querySelector('.skill-score').setAttribute('aria-label',tr('Usage level ','應用程度 ')+tool.level+'/100');
      detail.style.setProperty('--level',tool.level+'%');
      history.replaceState({...history.state,tree:{id:paths[index].id,type,key:tool.key}},'');
    }
    function showTools(group,filter,preferred){
      type=group;
      edges[index].querySelectorAll('.orbit-link').forEach((link,i)=>{
        link.classList.toggle('lit',type==='All'||type===paths[index].types[i]);
      });
      press(groups.querySelectorAll('button'),filter);
      reveal(groups,filter);
      const members=paths[index].members.filter(tool=>type==='All'||type===tool.type);
      tip.hidden=true;leaves.replaceChildren();leaves.scrollLeft=0;
      for(const tool of members){
        const leaf=action(null,()=>chooseTool(tool,leaf));
        const img=el('img');img.alt='';img.draggable=false;
        img.src=new URL('skill-icons/'+tool.icon,asset);
        leaf.setAttribute('aria-label',tool.label);
        leaf.onpointerenter=e=>{if(e.pointerType==='mouse')showTip(leaf);};
        leaf.onfocus=()=>{if(leaf.matches(':focus-visible'))showTip(leaf);};
        leaf.onpointerleave=leaf.onblur=()=>tip.hidden=true;
        leaf.append(img,el('span',tool.label,'sr-only'));
        leaves.append(leaf);
      }
      const target=Math.max(0,members.findIndex(tool=>tool.key===preferred));
      chooseTool(members[target],leaves.children[target]);
    }
    function chooseBranch(i,restore){
      const branch=paths[i];
      index=i;
      press(nodes,nodes[i]);
      edges.forEach((edge,j)=>edge.classList.toggle('active',j===i));
      banner.querySelector('img').src=new URL('media/portfolio/'+branch.photo+'-480.jpg',asset);
      banner.querySelector('.branch-name').textContent=branch.label;
      banner.querySelector('.branch-id').textContent=tr('Branch ','分支 ')+two(i+1);
      groups.replaceChildren();groups.scrollLeft=0;
      const types=['All',...branch.types];
      for(const group of types){
        const tab=action(zh?labels[group]:group,()=>showTools(group,tab,chosen.key),group==='All'?'tree-root':'type-node');
        groups.append(tab);
      }
      const selected=Math.max(0,types.indexOf(restore?.type));
      showTools(types[selected],groups.children[selected],restore?.key);
      body.scrollTop=0;
    }
    const nodes=paths.map(({id,label,symbol,angle,members},i)=>{
      const button=action(null,()=>chooseBranch(i),'branch-node');
      const [x,y]=point(angle);
      button.dataset.branch=id;
      button.style.left=x+'%';button.style.top=y+'%';
      button.style.setProperty('--delay',order.indexOf(i)*42+'ms');
      button.innerHTML=`<i>${icon(symbol)}</i><span></span>`;
      button.querySelector('span').textContent=label;
      button.setAttribute('aria-label',label+tr(', '+members.length+' skills','，'+members.length+' 項技能'));
      map.append(button);return button;
    });
    // These small desktop shortcuts mirror the full-size category buttons.
    edges.forEach((edge,i)=>edge.querySelectorAll('.orbit-target').forEach((target,j)=>{
      const category=paths[i].types[j],label=zh?labels[category]:category;
      const title=document.createElementNS(target.namespaceURI,'title');
      title.textContent=paths[i].label+' / '+label;target.append(title);
      target.addEventListener('click',()=>chooseBranch(i,{type:category}));
    }));
    function step(delta){
      chooseBranch((index+delta+paths.length)%paths.length);
    }
    for(const delta of [-1,1]){
      const button=action(null,()=>step(delta));
      button.innerHTML=icon('next');
      button.setAttribute('aria-label',delta<0?tr('Previous branch','上一個分支'):tr('Next branch','下一個分支'));
      banner.querySelector('.branch-pager').append(button);
    }
    // Arrow keys follow the arc and move through tools without trapping Tab.
    function arrows(container,direction){
      container.onkeydown=event=>{
        if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;
        event.preventDefault();
        const back=event.key==='ArrowLeft'||event.key==='ArrowUp';
        const current=event.target.closest('button');
        const next=direction(current,back?-1:1,event.key);
        if(next){next.focus({preventScroll:true});next.click();}
      };
    }
    arrows(map,(button,d)=>nodes[order[(order.indexOf(nodes.indexOf(button))+d+nodes.length)%nodes.length]]);
    arrows(groups,(button,d)=>d>0?button.nextElementSibling:button.previousElementSibling);
    arrows(leaves,(button,d,key)=>{
      const all=[...leaves.children],r=button.getBoundingClientRect();
      const horizontal=key==='ArrowLeft'||key==='ArrowRight';
      const adjacent=all.filter(node=>{
        const box=node.getBoundingClientRect();
        return horizontal ? Math.abs(box.y-r.y)<1 && (box.x-r.x)*d>0 : Math.abs(box.x-r.x)<1 && (box.y-r.y)*d>0;
      });
      return adjacent[d>0?0:adjacent.length-1];
    });
    const current=saved?.id||initial[stage.dataset.skill]||'vp';
    chooseBranch(Math.max(0,paths.findIndex(path=>path.id===current)),saved);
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
    body.onscroll=null;
    stage.toggleAttribute('data-catalogue',key==='skills' && record==='catalogue');
    stage.toggleAttribute('data-tree',key==='skills' && record!=='catalogue');
    dialog.dispatchEvent(new Event('panelchange'));
    if(sceneControls.parentNode!==stage){sceneControls.hidden=true;stage.append(sceneControls);}
    stage.querySelectorAll('[data-kit]').forEach(b=>b.setAttribute('aria-expanded',String(key==='discipline' && b.dataset.kit===record)));
    if(key==='lobby'){
      if(dialog.open)dialog.close();
      stage.removeAttribute('data-open');if(current)react('lobby');stage.dispatchEvent(new Event('posechange'));
      stage.dispatchEvent(new Event('recordchange'));
      if(current)(lastControl.isConnected?lastControl:focusReturn).focus({preventScroll:true});current='';return;
    }
    const kit=key==='discipline' && [...stage.querySelectorAll('[data-kit]')].find(b=>b.dataset.kit===record);
    if(key==='discipline' && !kit){history.replaceState(null,'','#lobby');return renderRoute();}
    if(key==='missions')picker.value='';
    if(kit){
      if(stage.dataset.skill!==kit.dataset.kit)delete stage.dataset.equipmentItem;
      stage.dataset.skill=kit.dataset.kit;picker.value=kit.dataset.kit;
      stage.style.setProperty('--kit-poster','url("'+new URL('media/main-street/'+kit.dataset.kit+'.webp?v=street-studio-5',asset).href+'")');
      stage.querySelectorAll('[data-kit]').forEach(b=>b.classList.toggle('equipped',b===kit));
    }
    current=key;stage.dataset.open=key;stage.removeAttribute('data-clean');stage.querySelector('.eye').setAttribute('aria-pressed','false');
    dialog.querySelector('h2').textContent=kit?kit.getAttribute('aria-label'):panels[key];
    body.replaceChildren();stage.dispatchEvent(new Event('recordchange'));body.removeAttribute('aria-busy');body.scrollTop=0;
    present();
    dialog.querySelector('h2').focus({preventScroll:true});
    animatePanel(true);
    if(key!=='discipline')react(key==='missions' && record?'project':key==='archive'?'contact':key);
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
            dialog.querySelector('h2').textContent=tr('Skill catalogue','技能目錄');
            body.append(action(tr('‹ Skill tree','‹ 技能樹'),()=>history.state?.from==='skills'?history.back():navigate('skills'),'record-back'));
            showRecord(source.querySelector('[data-skillset]'));
            document.dispatchEvent(new Event('catalogueopen'));
            const locate=action(tr('Show on tree','在技能樹顯示'),()=>{
              const card=body.querySelector('[data-skill-card][aria-pressed=true]');
              const active=body.querySelector('[data-skill-filter][aria-pressed=true]').dataset.skillFilter;
              const branches=card.dataset.groups.split(/\s+/);
              const id=branches.includes(active)?active:branches[0];
              history.replaceState({...history.state,tree:{id,key:card.dataset.skillName}},'','#skills');
              renderRoute(history.state);
            },'show-branch');
            const actions=body.querySelector('.skill-inspector__actions');
            actions.prepend(locate);
            body.querySelector('[data-skill-copy]').after(actions);
            if(wide.matches)body.querySelector('input')?.focus({preventScroll:true});
          } else {
            tree(source,restore?.tree);
          }
          return;
        }
        if(key==='missions'){
          const section=record && (records(source).find(s=>s.querySelector('h2').id===record||s.id===record) || [...source.querySelectorAll('[data-project]')].find(project=>project.id===record));
          if(section){
            const origin=history.state?.from==='discipline' && stage.querySelector('.rail .equipped');
            const backToList=()=>history.state?.fromList ? history.back() : navigate('missions');
            const tools=el('div',null,'project-actions');
            tools.append(origin ? action('‹ '+origin.getAttribute('aria-label'),()=>history.back(),'record-back')
              : action(tr('‹ All projects','‹ 全部作品'),backToList,'record-back'));
            tools.append(copyControl(new URL(files.missions+'#'+record,location.href).href,tr('Copy link','複製連結')));
            body.append(tools);
            dialog.querySelector('h2').textContent=section.dataset.project ||
              (record==='credits-title'?tr('Music videos','音樂錄像'):tr('Case study','製作案例'));
            showRecord(section);
            const group=section.dataset.project ? [...source.querySelectorAll('[data-project]')] :
              records(source).filter(s=>!s.querySelector('#credits-title'));
            const next=group[(group.indexOf(section)+1)%group.length];
            const nextName=next.dataset.project || next.querySelector('h2').textContent;
            const nextId=next.dataset.project ? next.id : next.querySelector('h2').id;
            const jump=link(nextName,files.missions+'#'+nextId);
            jump.classList.add('next-project');
            jump.prepend(el('small',tr('Next project','下一個作品')));
            body.append(jump,action(tr('Contact & downloads','聯絡及下載'),()=>navigate('contact'),'tool-index'));
          }
          else showWorkList(source,restore);
        } else if(key==='archive' || key==='contact'){
          dialog.querySelector('h2').textContent=panels.contact;
          const emails=source.querySelectorAll('a[href^="mailto:"]');
          const emailList=el('div',null,'record-list');
          for(const a of emails){
            const address=a.textContent.trim();
            const contact=link(address,a.getAttribute('href'));
            const label=a.href.includes('imaginedivision.com')?tr('Imagine Division · Studio','Imagine Division · 影棚'):tr('Project enquiries','合作查詢');
            const row=el('div',null,'contact-row');
            contact.prepend(el('small',label));
            const copy=copyControl(address,tr('Copy','複製'));
            copy.setAttribute('aria-label',tr('Copy email for ','複製電郵地址 ')+label);
            row.append(contact,copy);
            emailList.append(row);
          }
          body.append(el('h3',tr('Email me','電郵聯絡'),'list-title'),emailList);
          for(const a of source.querySelectorAll('a[href*=".pdf"], a[href^="https://github.com/"]')){
            const pdf=a.querySelector('.file-size');
            const name=!pdf?'GitHub':a.href.includes('/cv-')?tr('CV','履歷'):tr('2025 portfolio','2025 作品集');
            const item=link(name,a.getAttribute('href'));
            item.append(el('small',pdf?'PDF · '+pdf.textContent:'@noodledostuff'));
            actions.append(item);
          }
          actions.append(link(tr('All links','個人連結頁'),'links/'));
          actions.classList.add('documents');
          body.append(el('h3',tr('Downloads & links','下載及連結'),'list-title'),actions);
          for(const section of records(source).slice(1))showRecord(section);
        } else if(key==='news'){
          const sections=records(source);
          for(const section of sections)showRecord(section);
          if(!sections.length)body.append(el('p',tr('The Main street lobby is open.','街景大廳已開放。')));
        } else {
          for(const section of records(source))showRecord(section);
          if(key==='story'){
            const shortcuts=el('div',null,'profile-links');
            shortcuts.append(link(tr('View projects','瀏覽作品'),files.missions),link(tr('Contact & CV','聯絡及履歷'),files.contact));
            body.querySelector('#summary-title').closest('.split-copy').append(shortcuts);
            actions.append(action(panels.skills,()=>navigate('skills')),action(tr('How I work','我的製作方式'),()=>navigate('news')),
              action(tr('Contact & downloads','聯絡及下載'),()=>navigate('contact')));
            body.append(actions);
          }
        }
      } else {
        sceneControls.hidden=false;body.append(sceneControls);
        const read=link(tr('Reading view · no 3D','閱讀模式 · 關閉 3D'),files[entry]+'?view=read');
        read.classList.add('reading-link');
        body.append(read);
        const locale=zh?'../':'zh-hk/';
        body.append(link(zh?'English':'繁體中文',locale+(files[entry]||'index.html')+location.search+'#settings'));
      }
    }catch(error){
      if(id!==revision)return;
      body.removeAttribute('aria-busy');body.replaceChildren(el('p',tr('This section couldn’t load. Check your connection and try again.','暫時無法載入內容，請檢查網絡連線後再試。')),action(tr('Retry','重試'),()=>renderRoute(history.state)),link(tr('Open reading view','開啟閱讀模式'),(files[key]||files.lobby)+'?view=read'));
      console.warn('Lobby record unavailable',error);
    }
  }
  body.addEventListener('click',event=>{
    const a=event.target.closest('a[href]');
    if(!a || a.target || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
    const page=Object.entries(files).find(([,file])=>new URL(file,location.href).pathname===a.pathname && a.origin===location.origin);
    if(page && !a.search){
      event.preventDefault();
      if(body.querySelector('.work-filters'))history.replaceState({...history.state,origin:a.hash,scroll:body.scrollTop},'');
      if(current==='discipline')history.replaceState({...history.state,project:a.href,inspection:stage.dataset.inspection,item:stage.dataset.equipmentItem,demo:stage.dataset.demo},'');
      navigate(page[0],a.hash.slice(1));
    }
  });
  window.addEventListener('hashchange',()=>renderRoute(history.state));
  renderRoute();
})();
