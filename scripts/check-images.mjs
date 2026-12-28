// Verify that every relative image reference in src/content/posts resolves to a file.
import fs from 'node:fs';
import path from 'node:path';

const root = new URL('../src/content/posts/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const IMG = /!\[[^\]]*\]\((\.\/[^)\s]+)\)|<img[^>]+src=["'](\.\/[^"']+)["']/g;

const problems = [];
let posts = 0;
let refs = 0;

for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const dir = path.join(root, entry.name);
  const md = path.join(dir, 'index.md');
  if (!fs.existsSync(md)) {
    problems.push(`${entry.name}: missing index.md`);
    continue;
  }
  posts++;
  const text = fs.readFileSync(md, 'utf8');
  let m;
  IMG.lastIndex = 0;
  while ((m = IMG.exec(text))) {
    const rel = m[1] || m[2];
    refs++;
    if (!fs.existsSync(path.join(dir, rel))) problems.push(`${entry.name}: ${rel}`);
  }
}

console.log(`posts: ${posts}, refs: ${refs}, missing: ${problems.length}`);
for (const p of problems.slice(0, 30)) console.log('  ' + p);
