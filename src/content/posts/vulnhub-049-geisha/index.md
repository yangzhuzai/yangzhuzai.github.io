---
title: "VulnHub · Geisha"
published: 2024-10-11T13:27:00.000+00:00
description: "所有端口都看了一下，几乎都是这个样子，还怪好看的嘞，但是下下来看了一下，没有发现什么隐藏信息： 21端口： 这样的话，就只剩一个22端口了，尝试爆破，由于啥信息都没有，就只能试试geisha了： 大概跑了10多分钟，爆破出了密码为letme"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

## 渗透

所有端口都看了一下，几乎都是这个样子，还怪好看的嘞，但是下下来看了一下，没有发现什么隐藏信息：

![](./img-03.webp)

21端口：

![](./img-04.webp)

这样的话，就只剩一个22端口了，尝试爆破，由于啥信息都没有，就只能试试geisha了：

大概跑了10多分钟，爆破出了密码为letmein

![](./img-05.webp)

## 提权

![](./img-06.webp)

查看root密码：

![](./img-07.webp)

爆破hash:

跑了20分钟了，都没跑成功：

![](./img-08.webp)

忘了能读密钥啊：

![](./img-09.webp)

![](./img-10.webp)