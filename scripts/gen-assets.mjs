// Generate the profile avatar, banner and favicon in a restrained, professional style.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const outDir = new URL('../src/assets/images/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const publicFaviconDir = new URL('../public/favicon/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(publicFaviconDir, { recursive: true });

const NAVY = '#0b1b33';
const NAVY_2 = '#122a4d';
const CYAN = '#38bdf8';

const banner = `
<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="480" viewBox="0 0 1920 480">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#081326"/>
      <stop offset="0.45" stop-color="${NAVY}"/>
      <stop offset="1" stop-color="#16324f"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.72" cy="0.15" r="0.55">
      <stop offset="0" stop-color="${CYAN}" stop-opacity="0.30"/>
      <stop offset="1" stop-color="${CYAN}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="0.18" cy="0.9" r="0.5">
      <stop offset="0" stop-color="#6366f1" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#6366f1" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity="0.045" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1920" height="480" fill="url(#bg)"/>
  <rect width="1920" height="480" fill="url(#grid)"/>
  <rect width="1920" height="480" fill="url(#glow)"/>
  <rect width="1920" height="480" fill="url(#glow2)"/>
  <g stroke="#ffffff" stroke-opacity="0.10" fill="none" stroke-width="1.5">
    <path d="M-40 420 C 260 300, 520 470, 780 360 S 1240 250, 1520 330 S 1860 240, 1980 300"/>
    <path d="M-40 470 C 300 360, 560 520, 860 400 S 1320 300, 1600 380 S 1900 300, 1990 350" stroke-opacity="0.06"/>
  </g>
  <g fill="${CYAN}" fill-opacity="0.5">
    <circle cx="1560" cy="120" r="3"/>
    <circle cx="1640" cy="190" r="2"/>
    <circle cx="1420" cy="90" r="2"/>
  </g>
</svg>`;

const shieldPath =
  'M256 64 L400 112 V240 C400 336 336 400 256 432 C176 400 112 336 112 240 V112 Z';

const avatar = `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="ab" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0a1626"/>
      <stop offset="1" stop-color="#16324f"/>
    </linearGradient>
    <linearGradient id="ac" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7dd3fc"/>
      <stop offset="1" stop-color="#0ea5e9"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="112" fill="url(#ab)"/>
  <path d="${shieldPath}" fill="none" stroke="url(#ac)" stroke-width="18" stroke-linejoin="round"/>
  <path d="M196 236 L246 286 L326 202" fill="none" stroke="url(#ac)" stroke-width="22"
        stroke-linecap="round" stroke-linejoin="round"/>
  <g fill="#ffffff" fill-opacity="0.07">
    <circle cx="120" cy="120" r="46"/>
    <circle cx="410" cy="400" r="64"/>
  </g>
</svg>`;

const favicon = `
<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="fb" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0a1626"/>
      <stop offset="1" stop-color="#16324f"/>
    </linearGradient>
    <linearGradient id="fc" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7dd3fc"/>
      <stop offset="1" stop-color="#0ea5e9"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="112" fill="url(#fb)"/>
  <path d="${shieldPath}" fill="none" stroke="url(#fc)" stroke-width="26" stroke-linejoin="round"/>
  <path d="M196 236 L246 286 L326 202" fill="none" stroke="url(#fc)" stroke-width="32"
        stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

await sharp(Buffer.from(banner)).webp({ quality: 92 }).toFile(path.join(outDir, 'banner.webp'));
await sharp(Buffer.from(avatar)).webp({ quality: 95 }).toFile(path.join(outDir, 'avatar.webp'));
await sharp(Buffer.from(favicon)).resize(192, 192).png().toFile(path.join(publicFaviconDir, 'icon-192.png'));
await sharp(Buffer.from(favicon)).resize(32, 32).png().toFile(path.join(publicFaviconDir, 'icon-32.png'));
console.log('assets generated');
