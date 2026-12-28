// Demote markdown headings by one level (H1 -> H2 ...) so the page title stays the only H1
// and the right-hand table of contents picks up section headings. Skips fenced code blocks.
// Usage: node scripts/normalize-headings.mjs [--write]
import fs from 'node:fs';
import path from 'node:path';

const write = process.argv.includes('--write');
const postsRoot = path.join(process.cwd(), 'src/content/posts');

let changedPosts = 0;
let changedLines = 0;

for (const entry of fs.readdirSync(postsRoot, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const file = path.join(postsRoot, entry.name, 'index.md');
  if (!fs.existsSync(file)) continue;

  const text = fs.readFileSync(file, 'utf8');
  const fmMatch = text.match(/^---\n[\s\S]*?\n---\n/);
  const head = fmMatch ? fmMatch[0] : '';
  const body = text.slice(head.length);

  let inFence = false;
  let fenceMarker = null;
  let touched = 0;

  const lines = body.split('\n').map((line) => {
    const fence = line.match(/^\s*(```+|~~~+)/);
    if (fence) {
      if (!inFence) {
        inFence = true;
        fenceMarker = fence[1][0];
      } else if (fence[1][0] === fenceMarker) {
        inFence = false;
        fenceMarker = null;
      }
      return line;
    }
    if (inFence) return line;
    const h = line.match(/^(#{1,5})(\s+.*)$/);
    if (!h) return line;
    touched++;
    return `#${h[1]}${h[2]}`;
  });

  if (touched > 0) {
    changedPosts++;
    changedLines += touched;
    if (write) fs.writeFileSync(file, head + lines.join('\n'));
  }
}

console.log(`${changedPosts} post(s), ${changedLines} heading(s) ${write ? 'updated' : 'pending'}`);
