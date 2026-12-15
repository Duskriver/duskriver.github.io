// Run separately from npm test on a WebGPU-capable machine with Chrome.
// A file URL also exercises the bundled previews and offline texture loader.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const url = new URL('../dist/index.html', import.meta.url).href;
const browser = await chromium.launch({ channel: 'chrome' });
const errors = [];
const baseline = new Map();

function difference(a, b) {
  assert.equal(a.length, b.length);
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += Math.abs(a[i] - b[i]);
  return sum / a.length;
}

async function verify(backend) {
  const page = await browser.newPage({ viewport: { width: 880, height: 560 }, reducedMotion: 'reduce' });
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error' || message.text().includes('Keeping the printed cover')) {
      errors.push(message.text());
    }
  });
  await page.addInitScript((backend) => {
    if (backend === 'webgpu') return;
    Object.defineProperty(navigator, 'gpu', { value: undefined });
    if (backend === '2d') {
      const get = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (kind, ...options) {
        return kind === 'webgl2' ? null : get.call(this, kind, ...options);
      };
    }
  }, backend);
  await page.goto(url);
  await page.locator('#resume-open').waitFor();
  const checkBackend = async () =>
    assert.equal(await page.locator('#world').getAttribute('data-backend'), backend);
  await checkBackend();
  await page.evaluate(() => document.fonts.ready);

  async function frame(name) {
    const pixels = await sharp(await page.screenshot())
      .removeAlpha()
      .raw()
      .toBuffer();
    if (backend === 'webgpu') baseline.set(name, pixels);
    if (backend === 'webgl2') {
      const delta = difference(baseline.get(name), pixels);
      assert(delta < 3, name + ' differs between the two backends by ' + delta.toFixed(2) + '/255');
    }
    return pixels;
  }

  const open = async (id) => {
    await page.locator('#' + id + '-open').click();
    await page.locator('#' + id + '-view').waitFor();
  };
  const close = async () => {
    await page.keyboard.press('Escape');
    await page.locator('dialog[open]').waitFor({ state: 'detached' });
  };
  await frame('desk');
  await open('resume');
  await page.locator('.resume-pdf').waitFor();
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.resume-pdf')).opacity === '1');
  assert.equal(page.context().pages().length, 1);
  await frame('resume');
  const [pdf] = await Promise.all([page.waitForEvent('popup'), page.mouse.click(440, 280)]);
  await pdf.waitForURL(new URL('assets/resume.pdf', url).href);
  await pdf.close();
  assert(await page.locator('#resume-view').isVisible());
  await close();
  await open('photo');
  await page.keyboard.press('ArrowRight');
  await page.waitForFunction(() => document.querySelector('.photo-nav output').textContent.startsWith('02'));
  await frame('photo');
  await close();
  if (backend !== '2d') {
    await open('night');
    // The poster does not respond to zoom. Wait until the star field
    // actually changes the central image, including on slow adapters.
    const picture = async () =>
      sharp(await page.screenshot({ clip: { x: 315, y: 115, width: 250, height: 300 } }))
        .removeAlpha()
        .raw()
        .toBuffer();
    const original = await picture();
    await page.keyboard.press('Enter');
    const deadline = Date.now() + 20000;
    while (difference(original, await picture()) < 12) {
      assert(Date.now() < deadline, backend + ' star field did not zoom');
      await page.waitForTimeout(100);
    }
    await frame('zoom');
    await close();
  }
  await checkBackend();
  await page.close();
  console.log('Verified', backend);
}

try {
  for (const backend of ['webgpu', 'webgl2', '2d']) await verify(backend);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
