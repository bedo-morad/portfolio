/**
 * Renders the 1200x630 link-preview card to public/og.jpg.
 *
 * Run with `npm run og` after changing the name, role, or portrait. The output
 * is committed, so normal builds and deploys never depend on Playwright.
 */
import { chromium } from '@playwright/test';
import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const asset = (...parts) => pathToFileURL(path.join(root, ...parts)).href;
const file = (...parts) => path.join(root, ...parts);

// Inlined because a page created with setContent cannot load file:// subresources.
const portrait = await readFile(
  file('public/images/abdelrahman-mosad-transparent.png'),
);
const portraitData = `data:image/png;base64,${portrait.toString('base64')}`;

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: 'Space Grotesk';
    font-weight: 400;
    src: url('${asset('node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-400-normal.woff2')}') format('woff2');
  }
  @font-face {
    font-family: 'Space Grotesk';
    font-weight: 600;
    src: url('${asset('node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-600-normal.woff2')}') format('woff2');
  }
  @font-face {
    font-family: 'IBM Plex Mono';
    font-weight: 400;
    src: url('${asset('node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2')}') format('woff2');
  }
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px;
    height: 630px;
    background: #20232e;
    color: #f0eaff;
    font-family: 'Space Grotesk', sans-serif;
    display: flex;
    align-items: center;
    overflow: hidden;
    position: relative;
  }
  .glow {
    position: absolute;
    width: 720px;
    height: 720px;
    right: -180px;
    top: -230px;
    border-radius: 50%;
    background: radial-gradient(circle, #56516b 0%, #20232e00 68%);
  }
  .grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(#ffffff08 1px, transparent 1px),
      linear-gradient(90deg, #ffffff08 1px, transparent 1px);
    background-size: 60px 60px;
    mask-image: linear-gradient(120deg, #000 0%, transparent 62%);
  }
  .copy {
    position: relative;
    padding-left: 84px;
    width: 760px;
  }
  .eyebrow {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 17px;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: #8b809d;
    margin-bottom: 26px;
  }
  h1 {
    font-size: 74px;
    font-weight: 600;
    letter-spacing: -2.6px;
    line-height: 1.02;
  }
  h1 .dot { color: #b4a1df; }
  .role {
    margin-top: 24px;
    font-size: 31px;
    font-weight: 400;
    color: #d9d2ea;
  }
  .stack {
    margin-top: 18px;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 16px;
    letter-spacing: 2.6px;
    text-transform: uppercase;
    color: #8b809d;
  }
  .domain {
    position: absolute;
    left: 84px;
    bottom: 54px;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 17px;
    color: #b1a6c5;
  }
  .portrait {
    position: absolute;
    right: 92px;
    top: 96px;
    width: 400px;
    height: 400px;
  }
  .orbit {
    position: absolute;
    inset: -26px;
    border: 1px solid #9b94b155;
    border-radius: 50%;
  }
  .portrait img {
    width: 400px;
    height: 400px;
    border-radius: 50%;
    object-fit: cover;
    object-position: center 22%;
    border: 1px solid #716884;
    box-shadow: 0 30px 60px -30px #000a;
  }
</style>
</head>
<body>
  <div class="glow"></div>
  <div class="grid"></div>
  <div class="copy">
    <p class="eyebrow">Portfolio</p>
    <h1>Abdelrahman<br />Mosad<span class="dot">.</span></h1>
    <p class="role">Full-Stack Java Developer</p>
    <p class="stack">Java &middot; Spring Boot &middot; Angular</p>
  </div>
  <p class="domain">abdalrahman.tech</p>
  <div class="portrait">
    <div class="orbit"></div>
    <img src="${portraitData}" alt="" />
  </div>
</body>
</html>`;

await mkdir(file('public'), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: file('public/og.jpg'), type: 'jpeg', quality: 88 });
await browser.close();
console.log('Wrote public/og.jpg (1200x630)');
