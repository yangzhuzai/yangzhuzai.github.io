---
title: "VulnHub · DerpNStink1"
published: 2024-10-11T13:02:00.000+00:00
description: "先看21端口： 80端口： 首页源码发现 二级目录： gobuster： 修改hosts访问： wpscan: 插件： 用户名： 当前插件漏洞： 当前版本应该是1.4.6，但是很可惜，是个后台漏洞： 后台弱口令:admin/admin 根据"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

## 渗透测试

先看21端口：

![](./img-04.webp)

80端口：

![](./img-05.webp)

首页源码发现

![](./img-06.webp)

二级目录：

![](./img-07.webp)

gobuster：

![](./img-08.webp)

修改hosts访问：

![](./img-09.webp)

wpscan:

插件：

![](./img-10.webp)

用户名：

![](./img-11.webp)

当前插件漏洞：

当前版本应该是1.4.6，但是很可惜，是个后台漏洞：

![](./img-12.webp)

后台弱口令:admin/admin

![](./img-13.webp)

根据刚刚的插件漏洞，直接上传shell:

![](./img-14.webp)

或者手动传也是可以的：

![](./img-15.webp)

![](./img-16.webp)

## 提权

家目录：

![](./img-17.webp)

![](./img-18.webp)

![](./img-19.webp)

翻查密码：

![](./img-20.webp)

wedgie57

![](./img-21.webp)

尝试成功：

![](./img-22.webp)

在家目录里面翻查了半天：

![](./img-23.webp)

我以为是另外一个用户的，没想到还是自己的：

![](./img-24.webp)

算了，有GCC，上脚本：

![](./img-25.webp)

然后是作者留下的路：

在Documents下面有个pacp包，直接筛选，用wireshark太费时间：

![](./img-26.webp)

那就很舒服了：

![](./img-27.webp)

![](./img-28.webp)

![](./img-29.webp)