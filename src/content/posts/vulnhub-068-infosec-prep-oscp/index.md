---
title: "VulnHub · INFOSEC PREP OSCP"
published: 2024-10-11T13:08:00.000+00:00
description: "发现密钥： 但是没有用户名： wpsacn 通过在主页中翻找，可以知道目前的用户名是oscp： 使用密钥登录： SUID提权"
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

![](./img-04.webp)

发现密钥：

![](./img-05.webp)

![](./img-06.webp)

![](./img-07.webp)

但是没有用户名：

wpsacn

![](./img-08.webp)

![](./img-09.webp)

通过在主页中翻找，可以知道目前的用户名是oscp：

![](./img-10.webp)

使用密钥登录：

![](./img-11.webp)

## 提权

SUID提权

![](./img-12.webp)

![](./img-13.webp)