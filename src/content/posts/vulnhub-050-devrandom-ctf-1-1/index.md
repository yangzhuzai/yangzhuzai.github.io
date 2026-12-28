---
title: "VulnHub · DevRandom CTF 1.1"
published: 2024-10-11T13:26:00.000+00:00
description: "80端口看看吧： 对发现的目录挨个访问，发现可能利用的目标： 通过日志写进去后，读取出现了错误： 发现一个API，试了路径，暂时不知道什么意思： 4395874598yt3r9iy98r7r90t87treterrrrr 还有一个： 发现了"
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

80端口看看吧：

![](./img-04.webp)

![](./img-05.webp)

对发现的目录挨个访问，发现可能利用的目标：

![](./img-06.webp)

通过日志写进去后，读取出现了错误：

![](./img-07.webp)

发现一个API，试了路径，暂时不知道什么意思：

4395874598yt3r9iy98r7r90t87treterrrrr

![](./img-08.webp)

还有一个：

![](./img-09.webp)

发现了文件包含：

../../../../../../../etc/passwd

/var/www/html/

![](./img-10.webp)

呐其实我就开始琢磨包含刚刚写的webshell了：

试了半天，包含不上去，暂时不清楚是什么原因，待会儿看看代码：

![](./img-11.webp)

下策，ssh 爆破:

得到账号密码，时间巨长，建议挂着

trevor：qwertyuiop[]

![](./img-12.webp)

## 提权

sudo 提权

![](./img-13.webp)

![](./img-14.webp)

这个日志确实是可以getshell的，但是日志数量多了后面可能就会出现问题，可能是闭合的问题

![](./img-15.webp)