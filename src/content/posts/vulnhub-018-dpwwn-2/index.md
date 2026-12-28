---
title: "VulnHub · dpwwn 2"
published: 2024-10-11T13:58:00.000+00:00
description: "该靶机开机可能遇到当前硬件版本不支持设备“sata”。的提示，修改兼容性即可 好好好，搞了半天进不去grub，去vulnhub上看了一下，主机是静态IP，10.10.10.10，算了我改VM网段好伐 可以发现是dpwwn02的家目录，但是没"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
该靶机开机可能遇到当前硬件版本不支持设备“sata”。的提示，修改兼容性即可

![](./img-01.webp)

![](./img-02.webp)

好好好，搞了半天进不去grub，去vulnhub上看了一下，主机是静态IP，10.10.10.10，算了我改VM网段好伐

## 端口扫描

![](./img-03.webp)

![](./img-04.webp)

## 渗透

![](./img-05.webp)

可以发现是dpwwn02的家目录，但是没有写入权限，

![](./img-06.webp)

web

![](./img-07.webp)

wpscan

插件：

![](./img-08.webp)

用户名：

![](./img-09.webp)

存在任意文件读取，但是不是远程文件读取：

![](./img-10.webp)

后面再次看了一下nfs，给了sudo成功写入了文件，配合文件包含即可getshell

![](./img-11.webp)

![](./img-12.webp)

## 提权

比较简单

![](./img-13.webp)