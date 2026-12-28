---
title: "VulnHub · DEFCON Toronto Galahad"
published: 2024-10-11T13:14:00.000+00:00
description: "80端口 打开网页，发现一串二进制字符： 解开后是这一串内容： 发现s.txt: 解密出来： 后面没思路了，我还是不太喜欢这种CTF式的靶机，我满脑子只想着拿shell，所以，在查阅大量资料后，我只尝试进行拿到root： 经过一段骚操作： "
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

80端口

打开网页，发现一串二进制字符：

![](./img-04.webp)

解开后是这一串内容：

![](./img-05.webp)

![](./img-06.webp)

发现s.txt:

![](./img-07.webp)

解密出来：

![](./img-08.webp)

后面没思路了，我还是不太喜欢这种CTF式的靶机，我满脑子只想着拿shell，所以，在查阅大量资料后，我只尝试进行拿到root：

经过一段骚操作：

ssh账号nitro

密码：zeus

巨邪门儿，不喜欢ctf:

**井字棋先手，然后无脑下四角就能赢：**

![](./img-09.webp)

## 提权

疑似计划任务：

![](./img-10.webp)

先秒了再说

![](./img-11.webp)

再来回头看这个计划任务，整个目录都有写入权限：

![](./img-12.webp)

![](./img-13.webp)

![](./img-14.webp)

不过这个15分钟确实缺德：

![](./img-15.webp)