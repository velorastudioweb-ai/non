'use strict';
/*
 * Repeatable content migration. It reads the generated DOM through the same
 * qh-cms field index used by the visual editor, then writes a baseline
 * published overlay only when that page has no published document.
 *
 * Requires BLOB_READ_WRITE_TOKEN and local Playwright Chromium.
 */
const path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('playwright-core');
const { allPages } = require('../build/structure');
const L = require('../api/_qh/lib');
const A = require('../api/_qh/actions');

const ROOT = path.join(__dirname, '..');
try { process.loadEnvFile(path.join(ROOT, '.env.local')); } catch {}
const port = 8197;
const server = spawn(process.execPath, [path.join(ROOT, 'build', 'serve.js'), '--port', String(port)], { cwd: ROOT, stdio: 'ignore' });
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const slugOf = (url) => !url || url === '/' ? 'home' : url.replace(/^\/|\/$/g, '').replace(/\//g, '-').replace(/[^a-zA-Z0-9-]/g, '-').toLowerCase();

async function main() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) throw new Error('BLOB_READ_WRITE_TOKEN is required');
  await wait(500);
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const meta = await L.readDoc('pages/index.json', { pages: {} });
  let created = 0, skipped = 0;
  for (const route of allPages) {
    const slug = slugOf(route.url);
    await page.goto(`http://127.0.0.1:${port}${route.url}?qh_edit=1`, { waitUntil: 'networkidle' });
    const structure = await page.evaluate(() => window.QH_CMS_STRUCTURE || []);
    const overlay = {
      v: 1,
      seo: { title: route.seoTitle || route.h1 || '', description: route.seoDescription || '' },
      sections: {}, order: structure.map((s) => s.sid), added: []
    };
    structure.forEach((section) => {
      const fields = {};
      (section.fields || []).forEach((field) => {
        const out = {};
        if (field.type === 'img' || field.type === 'video') {
          if (field.src) out.src = field.src;
          if (field.poster) out.poster = field.poster;
          if (field.alt) out.alt = field.alt;
        } else if (field.type === 'link') {
          if (field.text) out.text = field.text;
          if (field.href) out.href = field.href;
        } else if (field.text) out.text = field.text;
        if (Object.keys(out).length) fields[field.fid] = out;
      });
      if (Object.keys(fields).length) overlay.sections[section.sid] = { fields };
    });
    const validated = A.validateOverlay(overlay);
    if (await L.readDoc(`pages/${slug}/published.json`, null)) { skipped++; continue; }
    await L.writeDoc(`pages/${slug}/published.json`, validated);
    meta.pages[slug] = Object.assign({}, meta.pages[slug], {
      slug, url: route.url, title: route.seoTitle || route.h1, published: true,
      hasDraft: false, migratedAt: L.nowIso(), sections: structure.length
    });
    created++;
  }
  await L.writeDoc('pages/index.json', meta);
  await browser.close();
  console.log(`CMS page migration complete: ${created} created, ${skipped} existing pages preserved.`);
}
main().catch((error) => { console.error(error.stack || error); process.exitCode = 1; }).finally(() => server.kill());
