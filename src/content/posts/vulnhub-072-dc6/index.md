---
title: "VulnHub · DC6"
published: 2024-10-11T13:04:00.000+00:00
description: "端口不多，就22和80，先看80吧 端口扫描 目测有wordpress: 需要修改hosts 粗略一看，可能是插件有问题： 但是未发现插件： 发现很多用户： 先爆破看看： 同时ssh也开始爆破: 作者，你真狗啊： 后台权限不是很高，查了一圈"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

## 获取立足点

端口不多，就22和80，先看80吧

端口扫描

目测有wordpress:

![](./img-04.webp)

![](./img-05.webp)

需要修改hosts

![](./img-06.webp)

粗略一看，可能是插件有问题：

![](./img-07.webp)

但是未发现插件：

![](./img-08.webp)

发现很多用户：

![](./img-09.webp)

先爆破看看：

![](./img-10.webp)

同时ssh也开始爆破:

![](./img-11.webp)

作者，你真狗啊：

![](./img-12.webp)

![](./img-13.webp)

后台权限不是很高，查了一圈，发现已知漏洞：

![](./img-14.webp)

修改目标和执行命令：

![](./img-15.webp)

![](./img-16.webp)

成功反弹shell:

![](./img-17.webp)

## 提权

meErKatZ

![](./img-18.webp)

这个密码试过所有用户了，不行，登录数据库，看看里面的密码，很可惜，都不能解密：

![](./img-19.webp)

在mark的家里面发现了这个信息：

成功切换到graham用户：

![](./img-20.webp)

发现有sudo权限，那么我们可能需要提权到jens用户了：

![](./img-21.webp)

看了一下backups.sh的权限，当前用户所属组有修改权限：

![](./img-22.webp)

直接修改后提权：

![](./img-23.webp)

![](./img-24.webp)