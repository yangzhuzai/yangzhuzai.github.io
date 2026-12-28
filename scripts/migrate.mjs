// Migrate the old Hugo posts into Fuwari (Astro) content collections.
// Usage: node scripts/migrate.mjs <oldPostsDir> <oldStaticDir> <outPostsDir>
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const [, , oldPostsDir, oldStaticDir, outPostsDir] = process.argv;
if (!oldPostsDir || !oldStaticDir || !outPostsDir) {
  console.error('usage: node scripts/migrate.mjs <oldPostsDir> <oldStaticDir> <outPostsDir>');
  process.exit(1);
}

const OLD_DATE = '2024-10-11T14:25:59+08:00';

const SLUG_OVERRIDES = {
  'HTB/0X000 HTB windows靶机总结.md': 'htb-000-windows-box-summary',
  'OSCP/Linux 提权.md': 'linux-privesc',
  'OSCP/kali 环境爬坑.md': 'kali-setup',
  'OSCP/web渗透.md': 'web-pentest',
  'OSCP/windows 提权.md': 'windows-privesc',
  'OSCP/反弹shell.md': 'reverse-shell',
  'OSCP/另类技巧.md': 'misc-tricks',
  'OSCP/域渗透思路总结.md': 'ad-pentest-notes',
  'OSCP/域渗透操作.md': 'ad-pentest-ops',
  'OSCP/客户端攻击.md': 'client-side-attack',
  'OSCP/常见服务.md': 'common-services',
  'OSCP/文件传输.md': 'file-transfer',
  'OSCP/端口扫描.md': 'port-scanning',
  'OSCP/隐藏信息获取&破解.md': 'stego-and-cracking',
  'OSCP/隧道代理.md': 'tunneling-proxy',
  'skill/001 JS逆向.md': 'js-reverse',
  'skill/002 常见前端加密算法.md': 'frontend-crypto',
  'skill/003 JS逆向实战案例一.md': 'js-reverse-case-1',
  'JAVA/JAVA高频组件漏洞/FastJson.md': 'fastjson',
  'JAVA/JAVA高频组件漏洞/Log4j2.md': 'log4j2',
  'JAVA/JAVA高频组件漏洞/Shiro.md': 'shiro',
  'JAVA/JAVA高频组件漏洞/Spring.md': 'spring',
  'JAVA/JAVA高频组件漏洞/Struts2.md': 'struts2',
  'JAVA/JAVA高频组件漏洞/Tomcat.md': 'tomcat',
  'JAVA/JAVA高频组件漏洞/Weblogic.md': 'weblogic',
  'JAVA/Java代码审计总结.md': 'java-code-audit',
  'vulnhub/0X000 前言.md': 'vulnhub-intro',
};

const CATEGORY_BY_DIR = {
  HTB: '靶场实战',
  vulnhub: '靶场实战',
  OSCP: '渗透基础',
  JAVA: '安全研究',
  skill: '安全研究',
};

const OSCP_TAGS = {
  'linux-privesc': ['Linux', '提权'],
  'windows-privesc': ['Windows', '提权'],
  'kali-setup': ['环境配置'],
  'web-pentest': ['Web安全'],
  'reverse-shell': ['反弹Shell'],
  'misc-tricks': ['技巧'],
  'ad-pentest-notes': ['域渗透', 'Active Directory'],
  'ad-pentest-ops': ['域渗透', 'Active Directory'],
  'client-side-attack': ['钓鱼', '客户端攻击'],
  'common-services': ['服务利用'],
  'file-transfer': ['文件传输'],
  'port-scanning': ['信息收集'],
  'stego-and-cracking': ['隐写', '密码破解'],
  'tunneling-proxy': ['隧道', '内网'],
};

const JAVA_TAGS = {
  fastjson: ['Java', '反序列化', 'Fastjson'],
  log4j2: ['Java', 'JNDI', 'Log4j2'],
  shiro: ['Java', '反序列化', 'Shiro'],
  spring: ['Java', 'Spring'],
  struts2: ['Java', 'OGNL', 'Struts2'],
  tomcat: ['Java', 'Tomcat'],
  weblogic: ['Java', 'Weblogic'],
  'java-code-audit': ['Java', '代码审计'],
};

const SKILL_TAGS = {
  'js-reverse': ['JS逆向', 'Web安全'],
  'frontend-crypto': ['前端加密', 'JS逆向'],
  'js-reverse-case-1': ['JS逆向', '实战案例'],
};

const PLATFORM_TITLE = { HTB: 'HTB', vulnhub: 'VulnHub' };

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function walk(dir, base = dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, base, out);
    else out.push(path.relative(base, p).split(path.sep).join('/'));
  }
  return out;
}

function parseFrontmatter(text) {
  const m = text.match(/^\+\+\+\r?\n([\s\S]*?)\r?\n\+\+\+\r?\n?/);
  if (!m) return { data: {}, body: text };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^\s*([A-Za-z_][\w]*)\s*=\s*(.*)$/);
    if (!kv) continue;
    let value = kv[2].trim();
    if (
      (value.startsWith("'") && value.endsWith("'")) ||
      (value.startsWith('"') && value.endsWith('"'))
    ) {
      value = value.slice(1, -1);
    }
    data[kv[1]] = value;
  }
  return { data, body: text.slice(m[0].length) };
}

function detectOs(body, platform) {
  if (/winrm|smbclient|bloodhound|kerberos|winpeas|powershell|mimikatz|adcs|域控/i.test(body)) return 'Windows';
  if (/sudo|ssh|linpeas|linux 提权|linux提权/i.test(body)) return 'Linux';
  return platform === 'vulnhub' ? 'Linux' : 'Windows';
}

function detectTechTags(body) {
  const tags = [];
  if (/bloodhound|kerberos|dcsync|adcs|域控|域渗透/i.test(body)) tags.push('域渗透');
  if (/sql注入|文件上传|ssrf|命令执行|反序列化/i.test(body)) tags.push('Web漏洞');
  if (/bypass|绕过|免杀/i.test(body)) tags.push('Bypass');
  return tags.slice(0, 2);
}

function buildDescription(body) {
  const plain = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/^#{1,6}\s+.*$/gm, ' ')
    .replace(/[*_>`|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return plain.slice(0, 120);
}

function resolveStatic(ref) {
  const direct = path.join(oldStaticDir, ref.replace(/^\//, ''));
  if (fs.existsSync(direct)) return direct;
  // Known naming drift: /oscp_img/oscp_img_20240111_172204.jpg vs IMG_20240111_172204.jpg
  const basename = path.basename(ref).replace(/^oscp_img_/, 'IMG_');
  const alt = path.join(oldStaticDir, path.dirname(ref.replace(/^\//, '')), basename);
  if (fs.existsSync(alt)) return alt;
  return null;
}

const IMG_RE = /!\[([^\]]*)\]\(([^)\s]+)(\s+"[^"]*")?\)|<img([^>]+)src=["']([^"']+)["']([^>]*)>/g;

const files = walk(oldPostsDir).filter((f) => f.endsWith('.md'));
const report = [];
let converted = 0;
let failed = [];

fs.mkdirSync(outPostsDir, { recursive: true });

for (const rel of files) {
  const abs = path.join(oldPostsDir, rel);
  const raw = fs.readFileSync(abs, 'utf8');
  const { data, body } = parseFrontmatter(raw);
  const dirName = rel.split('/')[0];
  const category = CATEGORY_BY_DIR[dirName] || '未分类';

  let slug = SLUG_OVERRIDES[rel];
  let title = data.title || path.basename(rel, '.md');

  if (!slug) {
    const m = title.match(/^0[xX](\d{3})\s*(.*)$/);
    if (m) {
      const name = m[2].trim();
      slug = `${dirName.toLowerCase()}-${m[1]}-${slugify(name) || 'box'}`;
      title = name;
    } else {
      slug = slugify(title) || `post-${report.length}`;
    }
  } else {
    title = title.replace(/^0[xX]\d{3}\s*/, '');
    title = title.replace(/^\d{3}\s+/, '');
  }

  if (PLATFORM_TITLE[dirName] && !/前言/.test(title)) {
    title = `${PLATFORM_TITLE[dirName]} · ${title.trim()}`;
  }
  title = title.replace(/\s+/g, ' ').trim();
  if (title === 'HTB · Windows靶机总结' || title === 'HTB · windows靶机总结') {
    title = 'HTB · Windows 靶机总结';
  }

  const postDir = path.join(outPostsDir, slug);
  fs.mkdirSync(postDir, { recursive: true });

  // Convert and rewrite images
  const refs = [];
  body.replace(IMG_RE, (all, alt, mdSrc, mdTitle, imgAttrs, imgSrc) => {
    const src = mdSrc || imgSrc;
    if (src && !/^https?:/i.test(src)) refs.push(src);
    return all;
  });
  const uniqueRefs = [...new Set(refs)];
  const mapping = new Map();

  for (let i = 0; i < uniqueRefs.length; i++) {
    const ref = uniqueRefs[i];
    const clean = decodeURIComponent(ref.split('#')[0].split('?')[0]);
    const srcPath = resolveStatic(clean);
    if (!srcPath) {
      failed.push({ slug, ref });
      mapping.set(ref, null);
      continue;
    }
    const outName = `img-${String(i + 1).padStart(2, '0')}.webp`;
    const outPath = path.join(postDir, outName);
    try {
      const buf = fs.readFileSync(srcPath);
      const webp = await sharp(buf).webp({ lossless: true, effort: 5 }).toBuffer();
      fs.writeFileSync(outPath, webp);
      mapping.set(ref, `./${outName}`);
      converted++;
    } catch (err) {
      failed.push({ slug, ref, error: err.message });
      mapping.set(ref, null);
    }
    if (converted % 100 === 0) console.log(`converted ${converted} images...`);
  }

  let newBody = body.replace(IMG_RE, (all, alt, mdSrc, mdTitle, imgAttrs, imgSrc) => {
    const src = mdSrc || imgSrc;
    if (!src || /^https?:/i.test(src)) return all;
    const replacement = mapping.get(src);
    if (!replacement) return all;
    if (mdSrc) return `![${alt}](${replacement})`;
    return `<img${imgAttrs.replace(/src=["'][^"']+["']/, `src="${replacement}"`)}>`;
  });

  // Tags
  let tags;
  if (dirName === 'OSCP') tags = OSCP_TAGS[slug] || ['渗透基础'];
  else if (dirName === 'JAVA') tags = JAVA_TAGS[slug] || ['Java'];
  else if (dirName === 'skill') tags = SKILL_TAGS[slug] || ['技巧'];
  else tags = [PLATFORM_TITLE[dirName], detectOs(newBody, dirName), ...detectTechTags(newBody)];

  const published = data.date || OLD_DATE;
  const description = buildDescription(newBody) || title;

  const fm = [
    '---',
    `title: ${JSON.stringify(title)}`,
    `published: ${published}`,
    `description: ${JSON.stringify(description)}`,
    `category: ${JSON.stringify(category)}`,
    `tags: [${tags.map((t) => JSON.stringify(t)).join(', ')}]`,
    'draft: false',
    'lang: zh_CN',
    '---',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(postDir, 'index.md'), fm + newBody.trimStart(), 'utf8');
  report.push({ slug, title, category, tags, published, images: uniqueRefs.length });
}

report.sort((a, b) => a.slug.localeCompare(b.slug));
fs.writeFileSync(
  path.join(outPostsDir, '_migration-report.json'),
  JSON.stringify({ posts: report, failed }, null, 2),
);

console.log(`\nposts: ${report.length}, images converted: ${converted}, failed refs: ${failed.length}`);
console.log('failed:', failed);
