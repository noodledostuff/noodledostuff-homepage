import {build} from 'esbuild';
import {portfolioIndex} from './portfolio-index.mjs';

import {writeFileSync} from 'node:fs';
import {markTransform, markOutline, markInks} from '../assets/js/noodle-mark.js';

writeFileSync(new URL('../assets/portfolio.json',import.meta.url),JSON.stringify(portfolioIndex(),null,2)+'\n');

const paths = [markOutline, ...markInks].map(({fill,path}) => `    <path fill="${fill}" d="${path}"/>`).join('\n');
writeFileSync(new URL('../assets/portfolio-mark.svg',import.meta.url),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 120" role="img" aria-label="麵">
  <g transform="matrix(${markTransform.join(' ')})" fill-rule="evenodd">
${paths}
  </g>
</svg>
`);

const common = {
  bundle: true,
  target: 'es2020',
  minify: true,
  legalComments: 'inline',
};

await build({
  ...common,
  entryPoints: ['assets/js/hong-kong-street.js'],
  format: 'esm',
  external: ['./street-boot.js*'],
  outfile: 'assets/js/street-runtime.js',
});

for (const entry of ['street-gpu', 'street-worker']) {
  await build({
    ...common,
    entryPoints: ['assets/js/' + entry + '-entry.js'],
    format: 'iife',
    outfile: 'assets/js/' + entry + '.js',
  });
}
