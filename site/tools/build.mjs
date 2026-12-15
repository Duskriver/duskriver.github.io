import { build } from 'esbuild';
import sharp from 'sharp';
import { copyFile, readFile, writeFile } from 'node:fs/promises';
import { projects, photos } from '../src/data.js';
import { fileURLToPath } from 'node:url';
const at = (path) => fileURLToPath(new URL(path, import.meta.url));
const resume = at('../dist/assets/resume.webp');
const cover = at('../src/night.webp');
// Keep only small previews in the opening shot.
async function thumbnail(path) {
  const bytes = await sharp(path)
    .resize({ height: 320, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toBuffer();
  return JSON.stringify('data:image/webp;base64,' + bytes.toString('base64'));
}
await build({
  entryPoints: [at('../src/app.js')],
  bundle: true,
  // Geometry addons import bare 'three'. Resolve that specifier to the same
  // build as the scene so the legacy renderer isn't shipped alongside TSL.
  plugins: [
    {
      name: 'three-webgpu',
      setup(bundler) {
        bundler.onResolve({ filter: /^three$/ }, () => ({
          path: fileURLToPath(import.meta.resolve('three/webgpu')),
        }));
      },
    },
  ],
  define: {
    __AME_PREVIEW__: JSON.stringify(
      'data:image/webp;base64,' + (await readFile(at('../src/ame.webp'))).toString('base64')
    ),
    __RESUME_PREVIEW__: await thumbnail(resume),
    __CARD_PREVIEW__: await thumbnail(cover),
    __WALL_PREVIEW__: await thumbnail(at('../dist/assets/' + photos[0])),
  },
  format: 'iife',
  target: 'es2020',
  outfile: at('../dist/main.js'),
  minify: true,
  legalComments: 'eof',
  logLevel: 'info',
});
await copyFile(at('../../node_modules/three/LICENSE'), at('../dist/three-license.txt'));
await copyFile(cover, at('../dist/assets/night.webp'));
const images = { night: 'data:image/webp;base64,' + (await readFile(cover)).toString('base64') };
images.resume = 'data:image/webp;base64,' + (await readFile(resume)).toString('base64');
for (const [key] of projects.flatMap((p) => p.shots)) {
  const bytes = await readFile(at('../dist/assets/' + key + '.webp'));
  images[key] = 'data:image/webp;base64,' + bytes.toString('base64');
}
for (const name of photos) {
  const bytes = await readFile(at('../dist/assets/' + name));
  images[name] = 'data:image/jpeg;base64,' + bytes.toString('base64');
}
await writeFile(at('../dist/offline.js'), 'window.portfolioImages=' + JSON.stringify(images) + ';\n');
