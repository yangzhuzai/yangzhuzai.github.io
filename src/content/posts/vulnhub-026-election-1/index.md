---
title: "VulnHub · eLection 1"
published: 2024-10-11T13:50:00.000+00:00
description: "东西不多，就那么几个，重点看起来要么在phpmyadmin要么在那个election中： 翻查了一圈，好像没看到什么明显的漏洞，邪门儿，冷静后再扫一次，打靶就是这样，很多时候是被自己困住的： 得到账号密码：love: P@$$w0rd@12"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

## 渗透

东西不多，就那么几个，重点看起来要么在phpmyadmin要么在那个election中：

![](./img-03.webp)

翻查了一圈，好像没看到什么明显的漏洞，邪门儿，冷静后再扫一次，打靶就是这样，很多时候是被自己困住的：

![](./img-04.webp)

得到账号密码：love: P@$$w0rd@123

![](./img-05.webp)

## 提权

![](./img-06.webp)

有GCC，考虑一下内核提权：

没什么好说的，秒了

![](./img-07.webp)