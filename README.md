# 养猪日记 · 博客源码

基于 [Astro](https://astro.build) + [Fuwari](https://github.com/saicaca/fuwari) 主题重构的个人博客，用于记录安全研究、靶场实战、渗透基础与工作中的技术沉淀。

- 站点地址：https://yangzhuzai.github.io/
- 内容组织：**两级目录（category）+ 标签（tags）+ 时间归档（archive）**
- 部署方式：推送到 `main` 分支后，GitHub Actions 自动构建并发布到 GitHub Pages

## 目录结构

```
从渗透测试到信息化建设随笔   个人转型经历系列（6 篇）

OSCP笔记
 ├─ HTB            HTB 靶机渗透记录
 ├─ VulnHub        VulnHub 靶机渗透记录（前言置顶，其余按 0X000 顺序）
 └─ OSCP笔记       提权、域渗透、隧道、信息收集等方法论

Web安全
 ├─ Java组件漏洞   Fastjson、Log4j2、Shiro、Struts2、Spring、Weblogic、Tomcat
 └─ JS逆向         JS 逆向与前端加密
```

目录层级配置在 `src/config.ts` 的 `categoryGroups`，文章 front matter 里的 `category` 填**最末级名字**（如 `HTB`），侧栏会自动归到对应的一级目录。

细分维度用 `tags`，例如 `域渗透`、`Active Directory`、`反序列化`、`JS逆向`。

## 本地开发

```bash
npm install
npm run dev        # 本地预览 http://localhost:4321
npm run build      # 构建 + 生成搜索索引（pagefind）
npm run preview    # 预览构建结果
```

## 写一篇新文章

每篇文章是一个文件夹（page bundle），图片和正文放在一起：

```
src/content/posts/my-new-post/
├── index.md
├── img-01.webp
└── img-02.webp
```

`index.md` 的 front matter：

```yaml
---
title: "文章标题"
published: 2026-01-01
description: "一句话摘要，会显示在列表卡片上"
category: "HTB"             # 末级目录：HTB / VulnHub / OSCP笔记 / Java组件漏洞 / JS逆向
tags: ["Java", "反序列化"]  # 细分标签，可多个
draft: false
lang: zh_CN
---
```

正文里引用同目录图片：`![](./img-01.webp)`。

也可以直接运行 `npm run new-post`，按交互提示创建。

## 目录结构

```
src/
├── config.ts              # 站点标题、导航、个人信息、主题色
├── content/
│   ├── posts/             # 文章（每篇一个目录）
│   └── spec/about.md      # 「关于」页面（求职向介绍）
├── assets/images/         # 头像、横幅
└── i18n/                  # 多语言文案
scripts/
├── migrate.mjs            # 旧 Hugo 文章迁移脚本（一次性）
├── gen-assets.mjs         # 生成头像/横幅/图标
└── new-post.js            # 新建文章
.github/workflows/deploy.yml
```

## 图片规范

- 统一使用 **无损 WebP**，仓库内不放原始 PNG（旧图在旧仓库的 git 历史里可查）
- 单篇图片放在该文章目录下，命名 `img-01.webp`、`img-02.webp`
- `astro.config.mjs` 已关闭 Astro 图片处理管线（`passthroughImageService`），构建快且不二次压缩

## 部署

仓库 Settings → Pages → Build and deployment → Source 选择 **GitHub Actions**，之后每次 push 到 `main` 自动发布。

## 从旧 Hugo 版本切换过来

旧站点是 Hugo + PaperMod，文件直接在仓库根目录。切换方式二选一：

**A. 保留旧历史（推荐先打 tag 备份）**

```bash
git clone https://github.com/yangzhuzai/yangzhuzai.github.io.git
cd yangzhuzai.github.io
git tag hugo-legacy            # 打个标签方便回滚
git push origin hugo-legacy
git rm -r --cached . && rm -rf * .github    # 清空工作区（保留 .git）
cp -r /path/to/new-site/. .                 # 放入新项目
git add -A
git commit -m "refactor: rebuild with Astro + Fuwari"
git push origin main
```

**B. 重新开始（仓库体积最小）**

旧仓库里 700MB 的 PNG 即使删掉文件也仍留在 git 历史里。若想彻底瘦身，只能丢掉旧历史（或另建一个仓库）：

```bash
git checkout --orphan astro-main
git add -A && git commit -m "init: Astro blog"
git branch -M main
git push -f origin main
```

不建议再 push 旧分支/tag，否则旧对象仍会被保留。需要留档的话，先在本地或网盘保存一份旧仓库压缩包。

