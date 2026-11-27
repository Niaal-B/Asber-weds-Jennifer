// Visual parity check: reference site vs. this build, same viewport, same frozen clock.
// Usage: node scripts/compare.mjs [localUrl] [refUrl]
// Output: .compare/<viewport>/{ref,local,diff}-<shot>.png and a per-element geometry report.
import { chromium } from 'playwright-core';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import fs from 'node:fs';
import path from 'node:path';

const LOCAL = process.argv[2] || 'http://localhost:3100/';
const REF = process.argv[3] || 'https://asber-jennifer.vercel.app/';
const VIEWPORTS = (process.env.VP || '1440x900,1024x768,768x1024,390x844').split(',');
// GSAP reads Date.now, so time must keep flowing; we only pin the clock at each shot
// (same instant on both sites) so the countdown digits match.
const T0 = new Date('2026-11-27T10:00:00Z').getTime();
const at = (s) => new Date(T0 + s * 1000);
const OUT = '.compare';

// Elements whose box we compare (first match of each selector).
const PROBES = [
  '.intro__stage', '.intro__label', '.intro__names', '.intro__enter',
  '.hero__label', '.hero__names', '.hero__date', '.player', '.vinyl', '.tonearm', '.hero__scroll',
  '.count__divider', '#countTitle', '.count__grid', '#cdDays', '.cap',
  '.invite__card', '.il-bismillah', '.il-parents', '.il-wording', '.il-names', '.il-parentsbride', '.il-date', '.il-time', '.il-venue',
  '.venue__art', '#venueTitle', '.venue__name', '.venue__addr', '#mapBtn',
  '.flow__stage', '#flowTitle', '.tl-item:nth-child(1)', '.tl-item:nth-child(2) .tl-text', '.tl-item:nth-child(6)',
  '.blessing__orn', '.blessing__quote', '.blessing__lead', '.blessing__names',
  '.closing', '#stdTitle', '.closing__names', '.closing__date', '.closing__rule', '.contact__title', '.contact__item', '#toTop',
  '.footer', '.footer__credit',
];

const STILL = `.vinyl__disc, .hero__scroll { animation: none !important; } * { caret-color: transparent !important; }`;

async function capture(browser, url, vp, dir, tag) {
  const [width, height] = vp.split('x').map(Number);
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.clock.install({ time: new Date(T0) });
  await page.clock.resume();
  const shoot = async (name, sec, opts = {}) => {
    await page.clock.pauseAt(at(sec));
    await page.waitForTimeout(100);
    await page.screenshot({ path: path.join(dir, `${tag}-${name}.png`), ...opts });
    await page.clock.resume();
  };
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(4500); // intro fade-in sequence
  await shoot('intro', 60);
  const introGeo = await geometry(page);

  await page.click('#enterBtn');
  await page.waitForTimeout(4500); // intro fade-out + hero entrance
  await page.addStyleTag({ content: STILL });
  await shoot('hero', 120);

  // Walk down the page so every once-only scroll reveal fires, then return to the top.
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += Math.round(height / 2)) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(250);
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(2500);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);
  await shoot('full', 180, { fullPage: true });
  const geo = { ...introGeo, ...(await geometry(page)) };
  await ctx.close();
  return geo;
}

function geometry(page) {
  return page.evaluate((probes) => {
    const out = {};
    for (const s of probes) {
      const el = document.querySelector(s);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      const cs = getComputedStyle(el);
      out[s] = { x: r.x, y: r.y + window.scrollY, w: r.width, h: r.height, fs: cs.fontSize, ff: cs.fontFamily.split(',')[0] };
    }
    return out;
  }, PROBES);
}

function diff(dir, shot) {
  const a = PNG.sync.read(fs.readFileSync(path.join(dir, `ref-${shot}.png`)));
  const b = PNG.sync.read(fs.readFileSync(path.join(dir, `local-${shot}.png`)));
  const w = Math.min(a.width, b.width), h = Math.min(a.height, b.height);
  const crop = (img) => {
    if (img.width === w && img.height === h) return img;
    const out = new PNG({ width: w, height: h });
    PNG.bitblt(img, out, 0, 0, w, h, 0, 0);
    return out;
  };
  const out = new PNG({ width: w, height: h });
  const n = pixelmatch(crop(a).data, crop(b).data, out.data, w, h, { threshold: 0.1 });
  fs.writeFileSync(path.join(dir, `diff-${shot}.png`), PNG.sync.write(out));
  return { pct: ((n / (w * h)) * 100).toFixed(3), size: `${a.width}x${a.height} vs ${b.width}x${b.height}` };
}

const browser = await chromium.launch({
  executablePath: process.env.CHROME || '/usr/bin/google-chrome',
  args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio', '--font-render-hinting=none'],
});
for (const vp of VIEWPORTS) {
  const dir = path.join(OUT, vp);
  fs.mkdirSync(dir, { recursive: true });
  const [ref, local] = await Promise.all([capture(browser, REF, vp, dir, 'ref'), capture(browser, LOCAL, vp, dir, 'local')]);
  console.log(`\n=== ${vp} ===`);
  for (const shot of ['intro', 'hero', 'full']) {
    const d = diff(dir, shot);
    console.log(`  ${shot.padEnd(6)} ${d.pct}% pixels differ  (${d.size})`);
  }
  for (const s of PROBES) {
    const r = ref[s], l = local[s];
    if (!r || !l) { if (r || l) console.log(`  MISSING ${s} ref=${!!r} local=${!!l}`); continue; }
    const deltas = ['x', 'y', 'w', 'h'].map((k) => [k, l[k] - r[k]]).filter(([, v]) => Math.abs(v) > 0.5);
    if (deltas.length || r.fs !== l.fs) {
      console.log(`  ${s.padEnd(34)} ${deltas.map(([k, v]) => `${k}${v > 0 ? '+' : ''}${v.toFixed(1)}`).join(' ')} ${r.fs !== l.fs ? `font ${r.fs}→${l.fs}` : ''}`);
    }
  }
}
await browser.close();
