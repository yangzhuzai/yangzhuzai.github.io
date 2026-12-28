---
title: "VulnHub · Sar1"
published: 2024-10-11T14:09:00.000+00:00
description: "发现sar2HTML目录： 起初看到这个页面，分析了一会儿，可能是计划任务提权？文件上传？ 后面就开始搜索这个应用的相关漏洞了，且版本合适： 看了一下脚本，大概这样构造就可以了 反弹shell: user.txtls 当真计划任务？"
category: "VulnHub"
tags: ["Linux", "Web漏洞"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

#### 目录扫描

![](./img-02.webp)

发现sar2HTML目录：

![](./img-03.webp)

## web渗透

起初看到这个页面，分析了一会儿，可能是计划任务提权？文件上传？

![](./img-04.webp)

后面就开始搜索这个应用的相关漏洞了，且版本合适：

![](./img-05.webp)

![](./img-06.webp)

![](./img-07.webp)

看了一下脚本，大概这样构造就可以了

![](./img-08.webp)

反弹shell:

![](./img-09.webp)

![](./img-10.webp)

## 提权

user.txtls

![](./img-11.webp)

![](./img-12.webp)

当真计划任务？

![](./img-13.webp)

![](./img-14.webp)

![](./img-15.webp)

![](./img-16.webp)