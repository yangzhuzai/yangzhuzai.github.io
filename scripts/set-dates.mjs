// Bulk update `published` dates from a CSV file (slug,published).
// Usage: node scripts/set-dates.mjs dates.csv [--write]
// Without --write it only prints a diff preview.
import fs from 'node:fs';
import path from 'node:path';

const [, , csvPath, flag] = process.argv;
if (!csvPath) {
  console.error('usage: node scripts/set-dates.mjs <dates.csv> [--write]');
  process.exit(1);
}

const postsRoot = path.join(process.cwd(), 'src/content/posts');
const rows = fs
  .readFileSync(csvPath, 'utf8')
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter(Boolean)
  .map((l) => l.split(',').map((s) => s.trim()))
  .filter(([slug]) => slug && !slug.startsWith('#'));

let updated = 0;
for (const [slug, published] of rows) {
  const file = path.join(postsRoot, slug, 'index.md');
  if (!fs.existsSync(file)) {
    console.warn(`skip (not found): ${slug}`);
    continue;
  }
  const text = fs.readFileSync(file, 'utf8');
  const next = text.replace(/^published:.*$/m, `published: ${published}`);
  if (next === text) continue;
  if (flag === '--write') fs.writeFileSync(file, next);
  console.log(`${flag === '--write' ? 'updated' : 'would update'} ${slug} -> ${published}`);
  updated++;
}
console.log(`${updated} post(s) ${flag === '--write' ? 'updated' : 'pending'}`);
