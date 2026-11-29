// Regenerate after changing Three.js, the lighting, or the opening materials.
import {createRequire} from 'node:module';
import {writeFile} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
const require = createRequire(import.meta.url);
const {chromium} = require(process.env.PLAYWRIGHT_CORE_PATH || 'playwright-core');
const browser = await chromium.launch({channel:'chrome'});
try {
  const page = await browser.newPage({reducedMotion:'reduce'});
  await page.route('**/street-shaders.bin',route => route.abort());
  await page.addInitScript(() => {
    const sources = new Map(), ids = new Map(), attachments = new Map(), bindings = new Map();
    const stages = [], programs = new Map();
    const prototype = WebGL2RenderingContext.prototype;
    function observe(method,record) {
      const original = prototype[method];
      prototype[method] = function(...args) {
        record(this,...args);
        return original.apply(this,args);
      };
    }
    observe('shaderSource',(gl,shader,source) => {
      if (!sources.has(source)) {
        sources.set(source,stages.length);
        stages.push([gl.getShaderParameter(shader,gl.SHADER_TYPE),source]);
      }
      ids.set(shader,sources.get(source));
    });
    observe('attachShader',(_,program,shader) => {
      if (!attachments.has(program)) attachments.set(program,[]);
      attachments.get(program).push(ids.get(shader));
    });
    observe('bindAttribLocation',(_,program,index,name) => {
      if (index === 0) bindings.set(program,name);
    });
    observe('linkProgram',(_,program) => {
      const shaders = attachments.get(program);
      const vert = shaders.find(i => stages[i][0] === WebGL2RenderingContext.VERTEX_SHADER);
      const frag = shaders.find(i => stages[i][0] === WebGL2RenderingContext.FRAGMENT_SHADER);
      const pair = [vert,frag,bindings.get(program) ?? null];
      programs.set(JSON.stringify(pair),pair);
    });
    window.capturePrograms = () => ({stages,programs:[...programs.values()]});
  });
  await page.goto(process.argv[2] || 'http://127.0.0.1:8000/');
  await page.locator('.scene-ready').waitFor({timeout:120000});
  const {stages,programs} = await page.evaluate(() => window.capturePrograms());
  if (!programs.length) throw new Error('No linked programs captured');
  const lines = [], ids = new Map();
  const shaders = stages.map(([type,source]) => [type,source.split('\n').map(line => {
    if (!ids.has(line)) {
      ids.set(line,lines.length);
      lines.push(line);
    }
    return ids.get(line);
  })]);
  const pack = gzipSync(JSON.stringify({lines,shaders,programs}),{level:9});
  await writeFile(new URL('../assets/js/street-shaders.bin',import.meta.url),pack);
  console.log(programs.length,'programs,',pack.length,'bytes');
} finally {
  await browser.close();
}
