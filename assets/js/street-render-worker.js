const street=new URL('../models/hong-kong-street/',import.meta.url);
self.streetRequests=new Map(['shanghai-opening.webp','Maps/crossing-light-opening.webp',
  'textures/billboard-parallel-phantasia.webp','textures/billboard-angela-pang-growth.webp',
  'Maps/rain-roofs.webp','Maps/moon-shadow.webp','Maps/junction-shadow.webp'].map(file=>{
  const url=new URL(file,street).href;
  return [url,fetch(url).catch(()=>null)];
}));
const boot=import('./street-boot.js?v=opening-9');
const runtime=import('./street-runtime.js?v=opening-9');
import('./street-programs.js?v=2').catch(()=>{});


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
for(const key of ['layout','surfaces','portrait'])assets[key]=new Promise(done=>{resolve[key]=done;});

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

self.onmessage=async ({data})=>{
  try{
    if(data.type==='port'){
      data.port.onmessage=event=>{resolve[data.name](event.data);data.port.close();};return;
    }
    if(data.type==='asset'){resolve[data.name](data.value);return;}
    if(data.type==='init'){
      if(typeof requestAnimationFrame!=='function')throw Error('Worker animation unavailable');
      state(data.state);
      data.canvas.width=data.canvas.height=1;
      const gl=data.canvas.getContext('webgl2',{alpha:true,depth:true,stencil:true,antialias:false});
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
