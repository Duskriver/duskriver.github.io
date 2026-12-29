// Re-export the printable source only when the résumé changes.
import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const asset = (ext) => fileURLToPath(new URL('../dist/assets/resume.' + ext, import.meta.url));
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await page.emulateMedia({ media: 'print' });
  await page.goto(new URL('../src/resume.html', import.meta.url).href);
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: asset('pdf'), printBackground: true, preferCSSPageSize: true });
  const preview = await page.locator('main').screenshot();
  await sharp(preview).webp({ quality: 92 }).toFile(asset('webp'));
} finally {
  await browser.close();
}

// Keep editing controls out of the public site and its PDF.
const source = await readFile(new URL('../src/resume.html', import.meta.url), 'utf8');
const editor = await readFile(new URL('resume-editor.html', import.meta.url), 'utf8');
// Keep the editor and its exported copies portable.
const portrait = await readFile(new URL('../src/portrait.jpg', import.meta.url), 'base64');
const standalone = source.replace('src="portrait.jpg"', `src="data:image/jpeg;base64,${portrait}"`);
await writeFile(new URL('../../简历编辑器.html', import.meta.url), standalone.replace('</body>', () => editor + '</body>'));
