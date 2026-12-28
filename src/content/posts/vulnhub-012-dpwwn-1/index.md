---
title: "VulnHub · dpwwn 1"
published: 2024-10-11T14:04:00.000+00:00
description: "web没发现问题，去找mysql的问题，直接开始爆破，发现被封了，第二天直接登录发现可以无密码： 本来是想直接写webshell的，看来没成功，就算了，进行一下信息收集： mistic testP@$$swordmistic 计划任务提权？"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

## 渗透

web没发现问题，去找mysql的问题，直接开始爆破，发现被封了，第二天直接登录发现可以无密码：

本来是想直接写webshell的，看来没成功，就算了，进行一下信息收集：

![](./img-02.webp)

![](./img-03.webp)

mistic   | testP@$$swordmistic

## 提权

计划任务提权？

![](./img-04.webp)

![](./img-05.webp)

![](./img-06.webp)

![](./img-07.webp)