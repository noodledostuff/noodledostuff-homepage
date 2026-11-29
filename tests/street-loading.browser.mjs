// Measure each layout with a fresh browser profile and an empty GPU shader cache.
import {createRequire} from 'node:module';
const require = createRequire(import.meta.url);
const {chromium} = require(process.env.PLAYWRIGHT_CORE_PATH || 'playwright-core');
const base = process.argv[2] || 'http://127.0.0.1:8000/';

for (const mobile of [false,true]) {
  const browser = await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try {
    const page = await browser.newPage({
      viewport: mobile ? {width:390,height:844} : {width:1440,height:900},
      hasTouch:mobile, reducedMotion:'no-preference',
    });
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions',{
      offline:false, latency:45, downloadThroughput:4000000, uploadThroughput:1000000,
    });
    await page.addInitScript(() => {
      performance.setResourceTimingBufferSize(2000);
      const observer = new MutationObserver(() => {
        if (!document.querySelector('.scene-ready')) return;
        observer.disconnect();
        const assets = performance.getEntriesByType('resource').filter(r=>r.name.startsWith(location.origin+'/'));
        const submitted = performance.now();
        requestAnimationFrame(() => requestAnimationFrame(() => {
          window.firstStreetFrame = {
            submittedMs:Math.round(submitted), afterPaintMs:Math.round(performance.now()),
            bytes:assets.reduce((sum,r)=>sum+r.encodedBodySize,0), requests:assets.length,
          };
        }));
      });
      observer.observe(document,{subtree:true,attributes:true,attributeFilter:['class']});
    });
    await page.goto(base,{waitUntil:'domcontentloaded'});
    await page.waitForFunction(()=>window.firstStreetFrame,null,{timeout:120000});
    console.log(mobile ? 'Mobile viewport' : 'Desktop viewport',await page.evaluate(()=>window.firstStreetFrame));
  } finally {
    await browser.close();
  }
}
