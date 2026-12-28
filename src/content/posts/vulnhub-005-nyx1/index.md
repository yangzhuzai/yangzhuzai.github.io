---
title: "VulnHub · Nyx1"
published: 2024-10-11T14:11:00.000+00:00
description: "目录扫描没有东西，发现提示： cewl收集密码，但是没爆出来： 查看WP，发现nmap扫描不够仔细： gobuster 的目录扫描同样深度不够： nmap扫出的是一个密钥文件： 使用密钥连接： user.txt sudo -l GCC SU"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

## 突破

目录扫描没有东西，发现提示：

![](./img-02.webp)

cewl收集密码，但是没爆出来：

![](./img-03.webp)

查看WP，发现nmap扫描不够仔细：

![](./img-04.webp)

gobuster 的目录扫描同样深度不够：

![](./img-05.webp)

nmap扫出的是一个密钥文件：

![](./img-06.webp)

使用密钥连接：

![](./img-07.webp)

## 提权

user.txt

![](./img-08.webp)

sudo -l 

![](./img-09.webp)

GCC SUDO提权

![](./img-10.webp)

![](./img-11.webp)

root.txt是空的？