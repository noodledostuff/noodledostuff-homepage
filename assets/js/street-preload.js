(() => {
  const params=new URLSearchParams(location.search);
  window.readPortfolio=params.get('view')==='read';
  if(window.readPortfolio)return;
  const runtime=document.createElement('link');
  runtime.rel='modulepreload';
  runtime.fetchPriority='high';
  runtime.href=new URL('street-runtime.js?v=lobby-14',document.currentScript.src);
  document.head.append(runtime);
  if(document.currentScript.hasAttribute('data-home')){
    const poster=document.createElement('link');
    poster.rel='preload';poster.as='image';poster.fetchPriority='high';
    const suffix=matchMedia('(orientation:portrait)').matches?'-portrait':'';
    poster.href=new URL('../media/main-street/arrival'+suffix+'.webp?v=street-studio-5',document.currentScript.src);
    document.head.append(poster);
  }
  const requested=params.get('scene');
  if ('DecompressionStream' in window && requested !== 'light') {
    const models = new URL('../models/',document.currentScript.src);
    const threaded=window.Worker && window.OffscreenCanvas && window.createImageBitmap &&
      HTMLCanvasElement.prototype.transferControlToOffscreen && matchMedia('(pointer:coarse)').matches;
    if(threaded){
      try {
        const canvas=document.createElement('canvas'),offscreen=canvas.transferControlToOffscreen();
        const worker=new Worker(new URL('../js/street-gpu.js?v=lobby-14',models),{name:'street-render'});
        worker.onerror=event=>{window.streetRenderFailure=event.message || 'GPU worker failed to start';};
        worker.postMessage({type:'warm',canvas:offscreen},[offscreen]);
        window.streetWarmCanvas=canvas;
        window.streetRenderWorker=worker;
      }catch { /* Continue on the UI thread. */ }
    }
    if(!window.streetRenderWorker){
      const gpu=document.createElement('script');
      gpu.src=new URL('../js/street-gpu.js?v=lobby-14',models);
      gpu.fetchPriority='high';
      window.streetGPUReady=new Promise(resolve=>{gpu.onload=gpu.onerror=resolve;});
      document.head.append(gpu);
    }
    const aspect=innerWidth/innerHeight;
    window.streetEntry=!!window.Worker && !location.hash && aspect>=.4 && aspect<=8/3 &&
      !navigator.connection?.saveData && !matchMedia('(prefers-reduced-data: reduce)').matches;
    const layout=window.streetEntry?'street-entry-v1.bin.gz':'street-layout-v1.bin.gz';
    window.streetRequests = new Map(['operator-street.glb.gz?v=scan-4','hong-kong-street/Maps/opening-images-v3.bin',
      'hong-kong-street/Maps/'+layout,'hong-kong-street/Maps/street-surfaces-v1.glb.gz'].map(file => {
      const url = new URL(file,models).href;
      return [url,fetch(url).catch(() => null)];
    }));
  }
  const saveData=!!navigator.connection?.saveData || matchMedia('(prefers-reduced-data: reduce)').matches;
  const phone=matchMedia('(pointer:coarse), (max-width:760px)').matches;
  window.streetBalanced=requested==='balanced' || (requested!=='full' && (phone || saveData));
  const requests=window.streetRequests;
  if(!requests || !window.Worker)return;
  const scripts=new URL('.',document.currentScript.src),models=new URL('../models/',scripts);
  function prepare(script,files,name){
    let worker;
    return new Promise((resolve,reject)=>{
      worker=new Worker(new URL('street-worker.js?v=stream-2',scripts),{name:script});
      if(window.streetRenderWorker){
        const {port1,port2}=new MessageChannel();
        worker.postMessage({port:port1},[port1]);
        window.streetRenderWorker.postMessage({type:'port',name,port:port2},[port2]);
      }
      worker.onerror=reject;
      worker.onmessage=({data})=>data.error ? reject(new Error(data.error)) : resolve(data);
      for(const [key,file] of Object.entries(files)){
        const url=new URL(file,models).href;
        const response=requests.get(url) || fetch(url);
        requests.delete(url);
        response.then(r=>{
          if(!r?.ok)throw Error('Failed to fetch '+file);
          const type=r.headers.get('Content-Type')?.split(';')[0];
          if(r.body && typeof DecompressionStream!=='undefined' && type==='application/gzip' && !r.headers.get('Content-Encoding')){
            // Pages serves the archive directly. Inflate it while the remaining bytes are in flight.
            const decoded=r.body.pipeThrough(new DecompressionStream('gzip'));
            return new Response(decoded).arrayBuffer().catch(async()=>{
              // Some mirrors deliver plain bytes under the archive MIME type.
              const retry=await fetch(url);
              if(!retry.ok)throw Error('Failed to fetch '+file);
              return retry.arrayBuffer();
            });
          }
          return r.arrayBuffer();
        }).then(bytes=>{
          const message=key==='layout' ? bytes : {[key]:bytes,hasGeometry:!!files.geometry};
          worker.postMessage(message,[bytes]);
        }).catch(reject);
      }
    }).catch(error=>{console.warn('Scene preparation unavailable',error);return null;})
      .finally(()=>worker?.terminate());
  }
  const maps='hong-kong-street/Maps/';
  const preparation=window.streetPreparation={
    layout:prepare('layout',{layout:maps+(window.streetEntry?'street-entry-v1.bin.gz':'street-layout-v1.bin.gz')},'layout'),
    surfaces:prepare('asset',{glb:maps+'street-surfaces-v1.glb.gz'},'surfaces'),
    portrait:prepare('asset',{glb:'operator-street.glb.gz?v=scan-4'},'portrait')
  };
  if(!window.streetRenderWorker)return;
  let worker;
  try{
    const canvas=window.streetWarmCanvas || document.createElement('canvas'),offscreen=window.streetWarmCanvas ? null : canvas.transferControlToOffscreen();
    delete window.streetWarmCanvas;
    worker=window.streetRenderWorker;
    delete window.streetRenderWorker;
    const state=stage=>({
      viewport:{width:stage?.clientWidth || innerWidth,height:stage?.clientHeight || innerHeight,
        density:devicePixelRatio,touch:true,balanced:window.streetBalanced},
      hidden:document.hidden,reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,
      stage:stage ? {...stage.dataset} : {},
    });
    const pending=window.streetRenderFailure ? [{type:'error',value:window.streetRenderFailure}] : [];
    delete window.streetRenderFailure;
    worker.onmessage=event=>pending.push(event.data);
    worker.onerror=event=>pending.push({type:'error',value:event.message});
    worker.postMessage({type:'init',canvas:offscreen,state:state(),saveData},offscreen ? [offscreen] : []);
    window.streetThread={worker,canvas,pending,state};
    delete window.streetPreparation;
    const imageURL=new URL(maps+'opening-images-v3.bin',models).href;
    const imageResponse=requests.get(imageURL) || fetch(imageURL);
    requests.delete(imageURL);
    imageResponse.then(r=>r.arrayBuffer()).then(value=>{
      worker.postMessage({type:'asset',name:'images',value},[value]);
    }).catch(()=>worker.postMessage({type:'asset',name:'images',value:null}));

    for(const [name,result] of Object.entries(preparation))result.then(value=>{
      if(!value && window.streetThread?.worker===worker)worker.postMessage({type:'asset',name,value:null});
    });
  }catch(error){
    worker?.terminate();delete window.streetThread;window.streetPreparation=preparation;
  }
})();
