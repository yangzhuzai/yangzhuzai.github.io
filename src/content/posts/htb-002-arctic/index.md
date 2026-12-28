---
title: "HTB · Arctic"
published: 2024-10-11T14:44:00.000+00:00
description: "端口扫描没有发现什么东西，使用浏览器看看： 在8500端口发现目录： 多点几个，就可以发现一个登录页面： 简单修改一下： getshell: user.txt 脚本跑一半卡住了： 暂且试试这个吧： 找了很多地方，最后在github找到了这个"
category: "HTB"
tags: ["Windows"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

## 获取立足点

端口扫描没有发现什么东西，使用浏览器看看：

在8500端口发现目录：

![](./img-04.webp)

多点几个，就可以发现一个登录页面：

![](./img-05.webp)

![](./img-06.webp)

简单修改一下：

![](./img-07.webp)

getshell:

![](./img-08.webp)

user.txt

![](./img-09.webp)

## 提权

![](./img-10.webp)

![](./img-11.webp)

脚本跑一半卡住了：

![](./img-12.webp)

暂且试试这个吧：

找了很多地方，最后在github找到了这个：

[https://github.com/zcgonvh/MS16-032/releases/tag/Release](https://github.com/zcgonvh/MS16-032/releases/tag/Release)

![](./img-13.webp)

![](./img-14.webp)

![](./img-15.webp)