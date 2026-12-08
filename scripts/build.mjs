import {build} from 'esbuild';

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
