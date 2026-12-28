---
title: "VulnHub · Sedna"
published: 2024-10-11T13:17:00.000+00:00
description: "先看samb吧： 80端口 疑似线索： tests/ data/dump.sql 恼火，没想到，中间件漏洞，没见过的： 修改poc: 试了无数的POC 最后无奈找到这个了："
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

## 渗透

先看samb吧：

![](./img-03.webp)

80端口

![](./img-04.webp)

疑似线索：

tests/_data/dump.sql

![](./img-05.webp)

恼火，没想到，中间件漏洞，没见过的：

![](./img-06.webp)

![](./img-07.webp)

修改poc:

![](./img-08.webp)

![](./img-09.webp)

![](./img-10.webp)

## 提权

试了无数的POC

最后无奈找到这个了：

![](./img-11.webp)

![](./img-12.webp)

![](./img-13.webp)

![](./img-14.webp)

![](./img-15.webp)