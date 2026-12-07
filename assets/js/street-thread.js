// This module only runs on the UI thread. The canvas is already rendering when
// the HUD mounts. Input, accessibility controls and navigation stay in the DOM.
export function connectStreetThread(thread,stage,fallback){
  const {worker,canvas}=thread;
  const original=stage.querySelector('.city-canvas');
  canvas.className=original.className;canvas.setAttribute('aria-hidden','true');
  original.replaceWith(canvas);
  const pause=stage.querySelector('[data-pause]'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const zh=document.documentElement.lang.startsWith('zh');
  const cancel=new AbortController(),options={signal:cancel.signal};
  function send(type){
    worker.postMessage({type,state:thread.state(stage)});
  }
  function fail(error){
    if(cancel.signal.aborted)return;
    cancel.abort();worker.terminate();delete window.streetThread;
    stage.classList.remove('scene-ready');delete stage.dataset.materialsReady;
    canvas.replaceWith(original);
    console.warn('Using main-thread street renderer',error);
    fallback(original);
  }
  function receive({type,value}){
    if(type==='error')return fail(value);
    if(type==='firstFrame'){
      stage.dispatchEvent(new CustomEvent('streetframe',{detail:value}));
      stage.classList.add('scene-ready');
    }else if(type==='visible')stage.classList.toggle('scene-ready',value);
    else if(type==='equipment')stage.dataset.equipmentReady=value;
    else if(type==='materials')stage.dataset.materialsReady='';
    else if(type==='playback'){
      const playing=value==='playing';
      pause.disabled=value==='lost';pause.setAttribute('aria-pressed',String(!playing));
      pause.textContent=playing?(zh?'暫停動態':'Pause motion'):(zh?'播放動態':'Resume motion');
      stage.toggleAttribute('data-motion-paused',!playing);
    }
  }
  worker.onmessage=event=>receive(event.data);
  worker.onerror=event=>fail(event.message);
  pause.addEventListener('click',()=>send('pause'),options);
  for(const event of ['recordchange','posechange','skilllevelup'])stage.addEventListener(event,()=>send(event),options);
  window.addEventListener('resize',()=>send('resize'),options);
  document.addEventListener('visibilitychange',()=>send('state'),options);
  reduced.addEventListener('change',()=>send('state'),options);
  send('recordchange');
  for(const data of thread.pending)receive(data);
  thread.pending.length=0;
}
