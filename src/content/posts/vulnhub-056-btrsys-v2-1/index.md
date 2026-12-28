---
title: "VulnHub · BTRSys v2.1"
published: 2024-10-11T13:20:00.000+00:00
description: "21端口 啥也没有 这靶机打得san值狂掉，那个图片看得很难受，主页里面两个图片，1.gif，2.gif难受，别看，很难受 疑似数据库名称： Lepton 有一个叫LEPTON的cms: 还有wordpress: wpsacn 插件： 用户"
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

啥也没有

![](./img-04.webp)

这靶机打得san值狂掉，那个图片看得很难受，主页里面两个图片，1.gif，2.gif难受，别看，很难受

疑似数据库名称：

Lepton

![](./img-05.webp)

有一个叫LEPTON的cms:

![](./img-06.webp)

还有wordpress:

![](./img-07.webp)

wpsacn

插件：

![](./img-08.webp)

用户

![](./img-09.webp)

直接爆破

![](./img-10.webp)

后台getshgell:

http://192.168.5.101/wordpress/wp-content/themes/twentyfourteen/404.php

![](./img-11.webp)

## 提权

![](./img-12.webp)

home目录下有用户btrisk，可以尝试登录数据库看看：

![](./img-13.webp)

![](./img-14.webp)

![](./img-15.webp)