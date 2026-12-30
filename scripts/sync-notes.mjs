// Re-sync the career posts from the Obsidian vault after note edits.
// Only 05 and 06 are refreshed; existing frontmatter is kept except `title`/`description`
// which are passed in below.
// Usage: node scripts/sync-notes.mjs <notesDir> <slug> <noteFile> [<slug> <noteFile> ...]
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const [, , notesDir, ...pairs] = process.argv;
if (!notesDir || pairs.length === 0 || pairs.length % 2 !== 0) {
  console.error('usage: node scripts/sync-notes.mjs <notesDir> <slug> <noteFile> [...]');
  process.exit(1);
}

const outRoot = path.join(process.cwd(), 'src/content/posts');

const linkMap = {
  '01 大学、秋招与深信服': ['大学、秋招与深信服', 'career-01-university-to-sangfor'],
  '02 深信服三年、骨折休养与OSCP': ['深信服三年、骨折休养与OSCP', 'career-02-sangfor-oscp'],
  '03 从零开始做医院信息化': ['从零开始做医院信息化', 'career-03-start-from-zero'],
  '04 甲方工作的五个挑战': ['甲方工作的五个挑战', 'career-04-five-challenges'],
  '05 信息化的日常工作': ['信息化的日常工作', 'career-05-daily-work'],
  '05 甲方信息化的日常工作': ['信息化的日常工作', 'career-05-daily-work'],
  '06 渗透视角看甲方信息化': ['渗透视角看甲方信息化', 'career-06-security-perspective'],
};

// 05 title follows the renamed note file; descriptions of posts that gained content.
const titleOverride = {
  'career-05-daily-work': '信息化的日常工作',
};
const descriptionOverride = {
  'career-06-security-perspective':
    '用攻击者的视角看自己建的网络：双院区拓扑、VLAN 隔离、准入杀毒联动、网闸 ACL、安全左移，以及医院本部 AI 落地的观察。',
};

for (let i = 0; i < pairs.length; i += 2) {
  const slug = pairs[i];
  const noteFile = pairs[i + 1];
  const dir = path.join(outRoot, slug);
  const mdPath = path.join(dir, 'index.md');
  const old = fs.readFileSync(mdPath, 'utf8');
  const fmMatch = old.match(/^---\n[\s\S]*?\n---\n/);
  let fm = fmMatch ? fmMatch[0] : '';

  let body = fs.readFileSync(path.join(notesDir, noteFile), 'utf8');
  body = body.replace(/^\s*# .*\r?\n+/, '');

  body = body.replace(/\[\[([^\]|#]+)(?:\|([^\]]+))?\]\]/g, (all, target, label) => {
    if (target === '网络拓扑重构_脱敏.drawio.png') return all;
    const entry = linkMap[target.trim()];
    if (!entry) return label || target;
    return `[${label || entry[0]}](/posts/${entry[1]}/)`;
  });

  body = body.replace(/^\*\*返回目录\*\*：.*\r?\n?/m, '').replace(/\n{3,}/g, '\n\n');

  if (body.includes('![[网络拓扑重构_脱敏.drawio.png]]')) {
    const imgSrc = path.join(notesDir, '网络拓扑重构_脱敏.drawio.png');
    const imgOut = path.join(dir, 'img-01.webp');
    if (!fs.existsSync(imgOut)) {
      const webp = await sharp(imgSrc).webp({ lossless: true, effort: 5 }).toBuffer();
      fs.writeFileSync(imgOut, webp);
    }
    body = body.replace(
      '![[网络拓扑重构_脱敏.drawio.png]]',
      '![双院区网络拓扑图（IP 已脱敏）](./img-01.webp)',
    );
  }

  if (fm) {
    if (titleOverride[slug]) {
      fm = fm.replace(/^title:.*$/m, `title: ${JSON.stringify(titleOverride[slug])}`);
    }
    if (descriptionOverride[slug]) {
      fm = fm.replace(/^description:.*$/m, `description: ${JSON.stringify(descriptionOverride[slug])}`);
    }
  } else {
    console.warn('no frontmatter in', slug);
  }

  fs.writeFileSync(mdPath, fm + body.trimStart(), 'utf8');
  console.log('synced', slug);
}
