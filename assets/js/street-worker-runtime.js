export function startStreetWorker(){
  const boot=import(new URL('street-boot.js?v=opening-11',self.location.href).href);
  const runtime=import(new URL('street-runtime.js?v=discipline-21-pbr1',self.location.href).href);

  // Only the UI state that affects a shot crosses the thread boundary.
  const display=new EventTarget(),stage=new EventTarget();
  display.reduced=new EventTarget();
  display.send=(type,value)=>self.postMessage({type,value});
  let lastPlayback,lastMaterials=false;
  display.playback=(playing,lost)=>{
    const value=lost?'lost':playing?'playing':'paused';
    if(lastPlayback!==value)display.send('playback',value);
    lastPlayback=value;
  };
  display.materialsReady=()=>{if(!lastMaterials)display.send('materials',true);lastMaterials=true;};
  stage.dataset={};
  stage.hasAttribute=key=>key==='data-tree' && 'tree' in stage.dataset;
  const assets={},resolve={};
  for(const key of ['layout','surfaces','portrait','images'])assets[key]=new Promise(done=>{resolve[key]=done;});

  function state(value){
    Object.assign(display,value.viewport);
    stage.dataset=value.stage;
    if(display.hidden!==value.hidden){
      display.hidden=value.hidden;
      display.dispatchEvent(new Event('visibilitychange'));
    }
    if(display.reduced.matches!==value.reduced){
      display.reduced.matches=value.reduced;
      display.reduced.dispatchEvent(new Event('change'));
    }
  }

  return async ({data})=>{
    try{
      if(data.type==='port'){
        data.port.onmessage=event=>{resolve[data.name](event.data);data.port.close();};return;
      }
      if(data.type==='asset'){resolve[data.name](data.value);return;}
      if(data.type==='init'){
        if(typeof requestAnimationFrame!=='function')throw Error('Worker animation unavailable');
        state(data.state);
        data.canvas=self.streetEarlyGPU?.canvas || data.canvas;
        if(!self.streetEarlyGPU)data.canvas.width=data.canvas.height=1;
        const gl=self.streetEarlyGPU?.gl || data.canvas.getContext('webgl2',{alpha:true,depth:true,stencil:true,antialias:false});
        if(!gl)throw Error('Worker WebGL2 unavailable');
        (await boot).openStreetCanvas(data.canvas,assets,gl);
        const {mountStreet}=await runtime;
        await mountStreet(data.canvas,stage,false,data.saveData,display);
      }else{
        state(data.state);
        if(data.type==='resize' || data.type==='pause')display.dispatchEvent(new Event(data.type));
        else if(data.type!=='state')stage.dispatchEvent(new Event(data.type));
      }
    }catch(error){display.send('error',String(error?.stack || error));}
  };
}
