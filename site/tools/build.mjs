import { build } from 'esbuild';
import { copyFile, readFile, writeFile } from 'node:fs/promises';
import { projects, photos } from '../src/data.js';
import { fileURLToPath } from 'node:url';
const at = (path) => fileURLToPath(new URL(path, import.meta.url));
await build({
  entryPoints: [at('../src/app.js')],
  bundle: true,
  loader: { '.webp': 'dataurl' },
  format: 'iife',
  target: 'es2020',
  outfile: at('../dist/main.js'),
  minify: true,
  legalComments: 'eof',
  logLevel: 'info',
});
await copyFile(at('../../node_modules/three/LICENSE'), at('../dist/three-license.txt'));
const images = {};
for (const [key] of projects.flatMap((p) => p.shots)) {
  const bytes = await readFile(at('../dist/assets/' + key + '.webp'));
  images[key] = 'data:image/webp;base64,' + bytes.toString('base64');
}
for (const name of photos) {
  const bytes = await readFile(at('../dist/assets/' + name));
  images[name] = 'data:image/jpeg;base64,' + bytes.toString('base64');
}
await writeFile(at('../dist/offline.js'), 'window.portfolioImages=' + JSON.stringify(images) + ';\n');
