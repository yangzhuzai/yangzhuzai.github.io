---
title: "VulnHub · Connect The Dots 1"
published: 2024-10-11T14:08:00.000+00:00
description: "web渗透一段实践后无果，查看其他端口： nfs可挂载： 收集信息： 发现密钥： 但是无法连接： 获得密码：TryToGuessThisNorris@2k19 尝试登录： 搜查了一圈没看到太多信息，盲猜可能需要提权到morris才能提到ro"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

## 目录扫描

![](./img-02.webp)

## WEB渗透

web渗透一段实践后无果，查看其他端口：

nfs可挂载：

![](./img-03.webp)

收集信息：

![](./img-04.webp)

发现密钥：

![](./img-05.webp)

但是无法连接：

![](./img-06.webp)

#### 至此思路断了，后面看WP，说看mysite中的cs文件，我最开始打眼一看，以为是css就是没管，没想到是CS，随后又是一个JSfuck编码和解码：

![](./img-07.webp)

![](./img-08.webp)

获得密码：TryToGuessThisNorris@2k19

尝试登录：

![](./img-09.webp)

![](./img-10.webp)

## 提权

![](./img-11.webp)

搜查了一圈没看到太多信息，盲猜可能需要提权到morris才能提到root

在html目录下查到了一个swp文件

想办法复原后出现密码：blehguessme090

![](./img-12.webp)

获得morris成功

![](./img-13.webp)


polkit提权

![](./img-14.webp)

除了这个办法之外，看了一下评论区的[https://github.com/dzonerzy/poc-cve-2021-4034/releases/tag/v0.2](https://github.com/dzonerzy/poc-cve-2021-4034/releases/tag/v0.2)

![](./img-15.webp)

