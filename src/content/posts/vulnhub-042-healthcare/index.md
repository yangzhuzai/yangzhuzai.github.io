---
title: "VulnHub · Healthcare"
published: 2024-10-11T13:34:00.000+00:00
description: "发现root目录，同时发现疑似提示，htdig to index our doc-tree。 收集到用户名：mailto 去收集了一下htdig是什么，然后没发现有用的利用方式： 完犊子， /openemr目录： 已知漏洞 修改url: a"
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

发现root目录，同时发现疑似提示，htdig to index our doc-tree。

![](./img-04.webp)

收集到用户名：mailto

![](./img-05.webp)

去收集了一下htdig是什么，然后没发现有用的利用方式：

![](./img-06.webp)

完犊子，

/openemr目录：

![](./img-07.webp)

![](./img-08.webp)

**已知漏洞**

![](./img-09.webp)

修改url:

![](./img-10.webp)

admin:3863efef9ee2bfbc51ecdca359c6302bed1389e8

medical:ab24aed5a7c4ad45615cd7e0da816eea39e4895d

![](./img-11.webp)

ackbar

medical

![](./img-12.webp)

在这个地方修改文件即可getshell:

![](./img-13.webp)

![](./img-14.webp)

## 提权

有点懒了，看了一下提示：/usr/bin/healthcheck：

strings查看一下：

就可以琢磨一下该如何提权了，执行了ifconfig、fdisk、du等命令

![](./img-15.webp)

环境变量劫持：

![](./img-16.webp)