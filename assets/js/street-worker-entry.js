import {prepareLayout} from './street-layout-worker.js';
import {prepareAsset} from './street-asset-worker.js';

const prepare=self.name==='layout' ? prepareLayout : prepareAsset;
let target=self;
self.onmessage=async event=>{
  if(event.data.port){target=event.data.port;return;}
  try{
    const result=await prepare(event);
    if(!result)return;
    target.postMessage(...result);
    if(target!==self)self.postMessage({forwarded:true});
  }catch(error){self.postMessage({error:String(error)});}
};
