// One-off: publish the 6 career notes from the Obsidian vault into blog posts.
// Usage: node scripts/publish-notes.mjs <notesDir>
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const notesDir = process.argv[2];
if (!notesDir) {
  console.error('usage: node scripts/publish-notes.mjs <notesDir>');
  process.exit(1);
}

const outRoot = path.join(process.cwd(), 'src/content/posts');
const CATEGORY = '从渗透测试到信息化建设随笔';

const posts = [
  {
    file: '01 大学、秋招与深信服.md',
    slug: 'career-01-university-to-sangfor',
    title: '大学、秋招与深信服',
    published: '2026-12-25',
    description:
      '从二本网络工程到第一份安全厂商工作：被推上去的班长、报班入门、秋招投遍网安原厂，最后去了深信服。',
    tags: ['职场', '转型', '秋招', '深信服'],
  },
  {
    file: '02 深信服三年、骨折休养与OSCP.md',
    slug: 'career-02-sangfor-oscp',
    title: '深信服三年、骨折休养与OSCP',
    published: '2026-12-26',
    description:
      '在深信服做安全服务的三年、股骨骨折与 8 个月在线办公、休养期备考 OSCP 与开始写博客——转折前的蓄力。',
    tags: ['职场', '转型', '深信服', 'OSCP'],
  },
  {
    file: '03 从零开始做医院信息化.md',
    slug: 'career-03-start-from-zero',
    title: '从零开始做医院信息化',
    published: '2026-12-27',
    description:
      '为什么从渗透测试去做甲方：一家新医院信息化从 0 开始，只有一个人，从项目招采切入，10 余个项目并发。',
    tags: ['职场', '转型', '信息化', '医院信息化'],
  },
  {
    file: '04 甲方工作的五个挑战.md',
    slug: 'career-04-five-challenges',
    title: '甲方工作的五个挑战',
    published: '2026-12-28',
    description:
      '医工鸿沟、参数难写、关联方众多、时间紧任务重、一个人扛——以及"脱离技术会不会废掉"的回答。',
    tags: ['职场', '转型', '信息化', '项目管理'],
  },
  {
    file: '05 甲方信息化的日常工作.md',
    slug: 'career-05-daily-work',
    title: '甲方信息化的日常工作',
    published: '2026-12-29',
    description:
      '近两年的甲方工作盘点：预算编制 10%、付款 5%、招采 15%、项目管理 40%、日常技术 30%。',
    tags: ['职场', '转型', '信息化', '项目管理'],
  },
  {
    file: '06 渗透视角看甲方信息化.md',
    slug: 'career-06-security-perspective',
    title: '渗透视角看甲方信息化',
    published: '2026-12-30',
    description:
      '用攻击者的视角看自己建的网络：双院区拓扑、VLAN 隔离、准入杀毒联动、网闸 ACL、安全左移与 AI。',
    tags: ['职场', '转型', '信息化', '网络安全'],
  },
];

// wikilink -> blog link
const linkMap = {
  '02 深信服三年、骨折休养与OSCP': ['深信服三年、骨折休养与OSCP', 'career-02-sangfor-oscp'],
  '01 大学、秋招与深信服': ['大学、秋招与深信服', 'career-01-university-to-sangfor'],
  '03 从零开始做医院信息化': ['从零开始做医院信息化', 'career-03-start-from-zero'],
  '04 甲方工作的五个挑战': ['甲方工作的五个挑战', 'career-04-five-challenges'],
  '05 甲方信息化的日常工作': ['甲方信息化的日常工作', 'career-05-daily-work'],
  '06 渗透视角看甲方信息化': ['渗透视角看甲方信息化', 'career-06-security-perspective'],
};

for (const p of posts) {
  const src = path.join(notesDir, p.file);
  let body = fs.readFileSync(src, 'utf8');

  // drop the H1 (the blog renders the title from frontmatter)
  body = body.replace(/^\s*# .*\r?\n+/, '');

  // replace nav wikilinks with blog links
  body = body.replace(/\[\[([^\]|#]+)(?:\|([^\]]+))?\]\]/g, (all, target, label) => {
    if (target === '网络拓扑重构_脱敏.drawio.png') return all; // handled below
    const entry = linkMap[target.trim()];
    if (!entry) return label || target;
    return `[${label || entry[0]}](/posts/${entry[1]}/)`;
  });

  // remove the "返回目录" line (总览 is not published)
  body = body.replace(/^\*\*返回目录\*\*：.*\r?\n?/m, '').replace(/\n{3,}/g, '\n\n');

  const dir = path.join(outRoot, p.slug);
  fs.mkdirSync(dir, { recursive: true });

  // convert the embedded topology image
  if (body.includes('![[网络拓扑重构_脱敏.drawio.png]]')) {
    const imgSrc = path.join(notesDir, '网络拓扑重构_脱敏.drawio.png');
    const webp = await sharp(imgSrc).webp({ lossless: true, effort: 5 }).toBuffer();
    fs.writeFileSync(path.join(dir, 'img-01.webp'), webp);
    body = body.replace('![[网络拓扑重构_脱敏.drawio.png]]', '![双院区网络拓扑图（IP 已脱敏）](./img-01.webp)');
  }

  const fm = [
    '---',
    `title: ${JSON.stringify(p.title)}`,
    `published: ${p.published}`,
    `description: ${JSON.stringify(p.description)}`,
    `category: ${JSON.stringify(CATEGORY)}`,
    `tags: [${p.tags.map((t) => JSON.stringify(t)).join(', ')}]`,
    'draft: false',
    'lang: zh_CN',
    '---',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(dir, 'index.md'), fm + body.trimStart(), 'utf8');
  console.log('wrote', p.slug);
}
