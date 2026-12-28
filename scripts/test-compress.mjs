import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const [, , staticDir] = process.argv;
const files = [];
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(png|jpe?g)$/i.test(e.name)) files.push(p);
  }
}
walk(staticDir);
files.sort(() => Math.random() - 0.5);
const sample = files.slice(0, 40);

let before = 0, after = 0;
for (const f of sample) {
  const buf = fs.readFileSync(f);
  const out = await sharp(buf).webp({ lossless: true, effort: 6 }).toBuffer();
  before += buf.length;
  after += out.length;
  const m = await sharp(buf).metadata();
  console.log(`${(buf.length / 1024).toFixed(0)}K -> ${(out.length / 1024).toFixed(0)}K  ${m.width}x${m.height}  ${path.basename(f)}`);
}
console.log(`sample ${(before / 1048576).toFixed(1)}MB -> ${(after / 1048576).toFixed(1)}MB (${((1 - after / before) * 100).toFixed(0)}% smaller)`);
