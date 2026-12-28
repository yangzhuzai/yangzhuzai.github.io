---
title: "VulnHub · Loly"
published: 2024-10-11T13:28:00.000+00:00
description: "改一下hosts文件： wpscan扫描 插件 用户 直接使用rockyou爆破得到密码： Username: loly, Password: fernando 后台上传webshell，找了老半天了： 路径： 提权到loly失败： 通过查"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

## 渗透

![](./img-03.webp)

![](./img-04.webp)

改一下hosts文件：

![](./img-05.webp)

wpscan扫描

插件

![](./img-06.webp)

用户

![](./img-07.webp)

直接使用rockyou爆破得到密码：

![](./img-08.webp)

Username: loly, Password: fernando

![](./img-09.webp)

后台上传webshell，找了老半天了：

![](./img-10.webp)

路径：

![](./img-11.webp)

![](./img-12.webp)

## 提权

提权到loly失败：

![](./img-13.webp)

通过查找网站的数据库密码，切换成功：

lolyisabeautifulgirl

![](./img-14.webp)

本来是不想用内核提权的，找了半天好像没其他方式了：

CVE-2017-16995

![](./img-15.webp)