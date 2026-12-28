---
title: "VulnHub · Bsides Vancouver 2018"
published: 2024-10-11T13:15:00.000+00:00
description: "21匿名登录： 用户名： ftp切换失败： 80端口 目录扫描 发现wordpress wpscan 用户 插件 试了一下刚刚的文件： 不行 上rockyou sudo -l没有密码 SUID发现可疑文件： 但是似乎用不了： 发现五个用户："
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

21匿名登录：

![](./img-04.webp)

用户名：

![](./img-05.webp)

ftp切换失败：

![](./img-06.webp)

80端口

目录扫描

![](./img-07.webp)

发现wordpress

![](./img-08.webp)

wpscan

用户

![](./img-09.webp)

插件

![](./img-10.webp)

试了一下刚刚的文件：

![](./img-11.webp)

不行

![](./img-12.webp)

上rockyou

![](./img-13.webp)

![](./img-14.webp)

## 提权

sudo -l没有密码

SUID发现可疑文件：

但是似乎用不了：

![](./img-15.webp)

发现五个用户：

和ftp里面的一样

![](./img-16.webp)

数据库信息：

![](./img-17.webp)

但是这个密码所有用户都用不了

![](./img-18.webp)

上脚本:

计划任务：

![](./img-19.webp)

![](./img-20.webp)

![](./img-21.webp)

![](./img-22.webp)

内核提权：

![](./img-23.webp)