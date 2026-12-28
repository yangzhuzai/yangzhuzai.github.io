---
title: "VulnHub · PumpkinGarden"
published: 2024-10-11T13:23:00.000+00:00
description: "21端口 可能存在jack用户，以及提到了PumpkinGarden 1515端口 提示说，南瓜图片可能能帮助我，以及在under the hood？ 尝试查看了一下首页的图片，没有发现东西 遂端口扫描，发现img 看看里面有什么好东西： "
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

## 渗透

21端口

可能存在jack用户，以及提到了PumpkinGarden

![](./img-04.webp)

1515端口

提示说，南瓜图片可能能帮助我，以及在under the hood？

![](./img-05.webp)

尝试查看了一下首页的图片，没有发现东西

遂端口扫描，发现img

![](./img-06.webp)

看看里面有什么好东西：

![](./img-07.webp)

c2NhcmVjcm93IDogNVFuQCR5

![](./img-08.webp)

这些图片又看了一下，没有隐藏信息，那么这个字符串是用来干嘛的？

scarecrow : 5Qn@$y

![](./img-09.webp)

居然登录成功了：

![](./img-10.webp)

## 提权

![](./img-11.webp)

![](./img-12.webp)

发现是goblin用户的密码：

![](./img-13.webp)

还有提示：

![](./img-14.webp)

但是sudo就可以提权：

![](./img-15.webp)

![](./img-16.webp)

Congratulations!

![](./img-17.webp)