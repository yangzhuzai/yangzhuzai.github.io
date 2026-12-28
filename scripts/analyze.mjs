// Analyze image references in the old Hugo content so we can plan migration.
// Usage: node analyze.js <contentDir> <staticDir>
import fs from 'node:fs';
import path from 'node:path';

const [, , contentDir, staticDir] = process.argv;
if (!contentDir || !staticDir) {
  console.error('usage: node analyze.js <contentDir> <staticDir>');
  process.exit(1);
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const mdFiles = walk(contentDir).filter((f) => f.endsWith('.md'));
const refRe = /!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)|<img[^>]+src=["']([^"']+)["']/g;

const refsByPost = new Map();
const fileCount = new Map();
let total = 0;

for (const file of mdFiles) {
  const text = fs.readFileSync(file, 'utf8');
  const refs = [];
  let m;
  refRe.lastIndex = 0;
  while ((m = refRe.exec(text))) {
    const raw = m[1] || m[2];
    if (!raw || /^https?:/i.test(raw) || raw.startsWith('data:')) continue;
    const clean = decodeURIComponent(raw.split('#')[0].split('?')[0]);
    refs.push(clean);
    fileCount.set(clean, (fileCount.get(clean) || 0) + 1);
    total++;
  }
  refsByPost.set(file, refs);
}

const staticFiles = walk(staticDir);
const staticRel = new Set(staticFiles.map((f) => '/' + path.relative(staticDir, f).split(path.sep).join('/')));

const missing = [];
for (const ref of fileCount.keys()) {
  if (!staticRel.has(ref)) missing.push(ref);
}

const unreferenced = [...staticRel].filter((f) => !fileCount.has(f));
const shared = [...fileCount.entries()].filter(([, c]) => c > 1);

const ext = {};
for (const f of staticFiles) {
  const e = path.extname(f).toLowerCase() || '(none)';
  ext[e] = (ext[e] || 0) + 1;
}

console.log('posts:', mdFiles.length);
console.log('image refs:', total, 'unique:', fileCount.size);
console.log('static files:', staticFiles.length);
console.log('extensions:', ext);
console.log('missing refs:', missing.length, missing.slice(0, 10));
console.log('unreferenced files:', unreferenced.length);
console.log('shared refs:', shared.length, shared.slice(0, 10));
console.log('posts with zero images:', [...refsByPost].filter(([, r]) => r.length === 0).length);
fs.writeFileSync(new URL('../image-map.json', import.meta.url), JSON.stringify({
  refsByPost: Object.fromEntries(refsByPost),
  fileCount: Object.fromEntries(fileCount),
  missing,
  unreferenced,
}, null, 2));
