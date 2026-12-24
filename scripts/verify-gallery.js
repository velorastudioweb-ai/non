'use strict';
/*
 * Functional and responsive gallery verification.
 * Requires the local server: node build/serve.js --port 8123
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright-core');

const BASE = process.env.QH_BASE_URL || 'http://localhost:8123';
const CHROME_PATH = process.env.CHROME_PATH ||
  (process.platform === 'win32'
    ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
    : process.platform === 'darwin'
      ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
      : '/usr/bin/google-chrome');
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
let pass = 0;
let fail = 0;
const ok = (name, condition, extra) => {
  if (condition) { pass++; console.log('PASS | ' + name); }
  else { fail++; console.log('FAIL | ' + name + (extra ? ' | ' + extra : '')); }
};

(async () => {
  const browser = await chromium.launch({ executablePath: CHROME_PATH });
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(BASE + '/gallery/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1200);
    const initial = await page.evaluate(() => ({
      cards: document.querySelectorAll('.media-gallery__card').length,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      counts: document.querySelector('[data-media-counts]')?.textContent || '',
      filters: document.querySelectorAll('[data-media-filter]').length,
      images: document.querySelectorAll('.media-gallery__card img').length,
      videos: document.querySelectorAll('.media-gallery__card video').length
    }));
    ok('gallery renders at ' + width + 'px', initial.cards > 0 && !initial.overflow && initial.filters === 2 && initial.images === 0 && initial.videos > 0, JSON.stringify(initial));
    ok('gallery counts visible at ' + width + 'px', /0 images/.test(initial.counts) && /1 videos/.test(initial.counts), initial.counts);
    await page.evaluate(async () => {
      for (;;) {
        const button = document.querySelector('[data-media-load]');
        if (!button || button.hidden) break;
        button.click();
        await new Promise((resolve) => setTimeout(resolve, 15));
      }
    });
    const complete = await page.evaluate(() => ({
      cards: document.querySelectorAll('.media-gallery__card').length,
      videos: document.querySelectorAll('video[preload="none"]').length,
      images: document.querySelectorAll('.media-gallery__card img').length,
      broken: Array.from(document.images).filter((image) => image.src && image.complete && image.naturalWidth === 0).length,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth
    }));
    ok('all progressive items accessible at ' + width + 'px', complete.cards > 0 && complete.images === 0 && complete.videos >= 1 && complete.broken === 0 && !complete.overflow, JSON.stringify(complete));
    if (width === 390) {
      await page.evaluate(() => {
        const search = document.querySelector('[data-media-search]');
        search.value = 'zee';
        search.dispatchEvent(new Event('input', { bubbles: true }));
      });
      await page.waitForTimeout(50);
      const searched = await page.locator('.media-gallery__card').count();
      ok('search filter works', searched > 0 && searched <= complete.cards, String(searched));
      const videoControls = await page.evaluate(() => {
        const video = document.querySelector('.media-gallery__card video');
        return Boolean(video && video.controls && video.preload === 'none');
      });
      ok('video controls work', videoControls);
    }
    ok('no gallery page errors at ' + width + 'px', errors.length === 0, errors.join(' | '));
    if ([390, 768, 1440].includes(width)) {
      fs.mkdirSync(path.join(__dirname, '..', 'docs', 'qa'), { recursive: true });
      await page.screenshot({ path: path.join(__dirname, '..', 'docs', 'qa', 'gallery-' + width + '.png'), fullPage: false });
    }
    await page.close();
  }
  await browser.close();
  console.log('\nRESULT: ' + pass + ' passed, ' + fail + ' failed');
  process.exit(fail ? 1 : 0);
})().catch((error) => { console.error(error.stack || error); process.exit(1); });
