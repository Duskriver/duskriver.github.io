// Re-export the printable source only when the résumé changes.
import { chromium } from 'playwright-core';
import sharp from 'sharp';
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
