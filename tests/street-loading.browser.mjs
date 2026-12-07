// Measure each layout with a fresh browser profile and an empty GPU shader cache.
import {createRequire} from 'node:module';
const require = createRequire(import.meta.url);
const {chromium} = require(process.env.PLAYWRIGHT_CORE_PATH || 'playwright-core');
const base = process.argv[2] || 'http://127.0.0.1:8000/';

const trials=Number(process.argv[3] || 1);
const samples=new Map();
for(let run=1;run<=trials;run++)for (const [mobile,slowdown] of [[false,1],[true,1],[true,4]]) {
  const browser = await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try {
    const page = await browser.newPage({
      viewport: mobile ? {width:390,height:844} : {width:1440,height:900},
      hasTouch:mobile,isMobile:mobile,deviceScaleFactor:mobile?3:1, reducedMotion:'no-preference',
    });
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:slowdown});
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions',{
      offline:false, latency:45, downloadThroughput:4000000, uploadThroughput:1000000,
    });
    await page.addInitScript(() => {
      performance.setResourceTimingBufferSize(2000);
      let workerPixel;
      document.addEventListener('streetframe',event=>{workerPixel=event.detail;},true);
      const observer = new MutationObserver(() => {
        if (!document.querySelector('.scene-ready')) return;
        observer.disconnect();
        const assets = performance.getEntriesByType('resource').filter(r=>r.name.startsWith(location.origin+'/'));
        const submitted=performance.now();
        const canvas=document.querySelector('.scene-ready .city-canvas');
        const pixel=workerPixel || new Uint8Array(4);
        // A readback makes the benchmark wait for the submitted live GPU draw.
        if(!workerPixel){
          const gl=canvas.getContext('webgl2');
          gl.readPixels(gl.drawingBufferWidth>>1,gl.drawingBufferHeight>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
        }
        const gpuReadyMs=Math.round(performance.now());
        if(!pixel[3] || !(pixel[0] || pixel[1] || pixel[2]))throw Error('Opening WebGL frame was blank');
        requestAnimationFrame(() => requestAnimationFrame(() => {
          window.firstStreetFrame = {
            submittedMs:Math.round(submitted),gpuReadyMs,afterPaintMs:Math.round(performance.now()),
            firstHtmlByteMs:Math.round(performance.getEntriesByType('navigation')[0].responseStart),
            documentBytes:assets.reduce((sum,r)=>sum+r.encodedBodySize,0), documentRequests:assets.length,
          };
        }));
      });
      observer.observe(document,{subtree:true,attributes:true,attributeFilter:['class']});
    });
    await page.goto(base,{waitUntil:'domcontentloaded'});
    await page.waitForFunction(()=>window.firstStreetFrame,null,{timeout:120000});
    const layout=mobile?'mobile':'desktop',profile=layout+' '+slowdown+'x CPU';
    const timing=await page.evaluate(()=>window.firstStreetFrame);
    console.log({run,layout,cpuSlowdown:slowdown},timing);
    if(!samples.has(profile))samples.set(profile,[]);
    samples.get(profile).push(timing.afterPaintMs);
  } finally {
    await browser.close();
  }
}

for(const [profile,times] of samples){
  times.sort((a,b)=>a-b);
  const mid=Math.floor(times.length/2);
  const median=times.length%2 ? times[mid] : (times[mid-1]+times[mid])/2;
  console.log({profile,trials:times.length,underTwoSeconds:times.filter(ms=>ms<2000).length,
    medianMs:median,fastestMs:times[0],slowestMs:times[times.length-1]});
}
