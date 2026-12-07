// Regenerate after changing Three.js, the lighting, or the opening materials.
import {createRequire} from 'node:module';
import {writeFile} from 'node:fs/promises';
const require = createRequire(import.meta.url);
const {chromium} = require(process.env.PLAYWRIGHT_CORE_PATH || 'playwright-core');
const browser = await chromium.launch({channel:'chrome'});
try {
  const page = await browser.newPage({reducedMotion:'reduce'});
  await page.route('**/street-programs.js*',route => route.abort());
  await page.addInitScript(() => {
    const sources = new Map(), ids = new Map(), attachments = new Map(), bindings = new Map();
    const stages = [], programs = new Map(), pairs=new Map(), inputLayouts=new Map();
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
      programs.set(JSON.stringify(pair),pair);pairs.set(program,pair);
    });
    const captureLayout=gl=>{
      const program=gl.getParameter(gl.CURRENT_PROGRAM),pair=pairs.get(program);
      if(!pair || !stages[pair[0]][1].includes('#define USE_SKINNING'))return;
      const attributes=[];
      for(let i=0;i<gl.getProgramParameter(program,gl.ACTIVE_ATTRIBUTES);i++){
        const attr=gl.getActiveAttrib(program,i),loc=gl.getAttribLocation(program,attr.name);
        if(!gl.getVertexAttrib(loc,gl.VERTEX_ATTRIB_ARRAY_ENABLED))continue;
        attributes.push([attr.name,...[gl.VERTEX_ATTRIB_ARRAY_SIZE,gl.VERTEX_ATTRIB_ARRAY_TYPE,
          gl.VERTEX_ATTRIB_ARRAY_NORMALIZED,gl.VERTEX_ATTRIB_ARRAY_INTEGER].map(flag=>gl.getVertexAttrib(loc,flag)),loc]);
      }
      const layout=[...pair,attributes];
      inputLayouts.set(JSON.stringify(layout),layout);
    };
    observe('drawElements',captureLayout);
    window.capturePrograms = () => ({stages,programs:[...programs.values()],inputLayouts:[...inputLayouts.values()]});
  });
  await page.goto(process.argv[2] || 'http://127.0.0.1:8000/');
  await page.locator('.scene-ready').waitFor({timeout:120000});
  const {stages,programs,inputLayouts} = await page.evaluate(() => window.capturePrograms());
  if (!programs.length) throw new Error('No linked programs captured');
  const lines = [], ids = new Map();
  const shaders = stages.map(([type,source]) => [type,source.split('\n').map(line => {
    if (!ids.has(line)) {
      ids.set(line,lines.length);
      lines.push(line);
    }
    return ids.get(line);
  })]);
  const pack = 'export default '+JSON.stringify({lines,shaders,programs,inputLayouts})+';\n';
  await writeFile(new URL('../assets/js/street-programs.js',import.meta.url),pack);
  console.log(programs.length,'programs,',pack.length,'bytes');
} finally {
  await browser.close();
}
