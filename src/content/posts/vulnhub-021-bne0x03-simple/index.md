---
title: "VulnHub · BNE0x03-Simple"
published: 2024-10-11T13:55:00.000+00:00
description: "忘了截图，扫完只开了80端口 文件上传 发现users.txt 有GCC，算了，不找了，内核提权吧："
category: "VulnHub"
tags: ["Linux", "Web漏洞"]
draft: false
lang: zh_CN
---
## 端口扫描

忘了截图，扫完只开了80端口

## getshell

文件上传

![](./img-01.webp)

![](./img-02.webp)

## 提权

发现users.txt

![](./img-03.webp)

有GCC，算了，不找了，内核提权吧：

![](./img-04.webp)