---
title: "VulnHub · Victim 1"
published: 2024-10-11T13:59:00.000+00:00
description: "同样要修改IP地址： 80端口： 有joomla?，发现疑似账户名or密码，h@ck3rz! access.txt，但是看起来没什么用： 8080端口： file.php，看起是想文件包含？，但是没有php解析环境 8999端口，目录遍历，"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
同样要修改IP地址：

![](./img-01.webp)

## 端口扫描

![](./img-02.webp)

![](./img-03.webp)

## 渗透

80端口：

![](./img-04.webp)

有joomla?，发现疑似账户名or密码，h@ck3rz!

![](./img-05.webp)

![](./img-06.webp)

access.txt，但是看起来没什么用：

![](./img-07.webp)

8080端口：

file.php，看起是想文件包含？，但是没有php解析环境

![](./img-08.webp)

8999端口，目录遍历，又是wordpress?，但是好像没有php解析环境：

![](./img-09.webp)

9000端口：

![](./img-10.webp)

![](./img-11.webp)

后面还是看了WP，我是发现那个cap文件了的，也看到了802.11协议，但是没细想要去破解无线账号密码：

aircrack-ng -w /usr/share/wordlists/rockyou.txt WPA-01.cap

SSID为账号：

dlink

![](./img-12.webp)

p4ssword

![](./img-13.webp)

## 提权

非常简单

![](./img-14.webp)