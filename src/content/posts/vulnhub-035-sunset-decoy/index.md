---
title: "VulnHub · sunset decoy"
published: 2024-10-11T13:41:00.000+00:00
description: "目录扫描没发现东西， 然后看了一下，是目录浏览，没有继续扫的必要了： 需要密码： 破解 shadow账号就这两个，破解一下试试把： 爆破shadow密码： 出现密码: 296640a3b825115a47b68fc44501c828 ser"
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

目录扫描没发现东西，

![](./img-04.webp)

![](./img-05.webp)

然后看了一下，是目录浏览，没有继续扫的必要了：

![](./img-06.webp)

需要密码：

![](./img-07.webp)

破解

![](./img-08.webp)

![](./img-09.webp)

shadow账号就这两个，破解一下试试把：

![](./img-10.webp)

爆破shadow密码：

```
john shadow --format=crypt --wordlist=/usr/share
```

出现密码:

296640a3b825115a47b68fc44501c828

server

![](./img-11.webp)

登录成功：

![](./img-12.webp)

## 提权

上来发现是受限的shell，想办法逃逸一下：

发现文章：

[https://blog.csdn.net/qq_43168364/article/details/111830233](https://blog.csdn.net/qq_43168364/article/details/111830233)

```
sh 296640a3b825115a47b68fc44501c828@192.168.5.101 "bash --noprofile"
```

![](./img-13.webp)

一个哑shell，升级成交互式shell，然后环境变量又没了，恢复一下

```
export PATH=$PATH:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/local/games:/usr
```

![](./img-14.webp)

SUID和sudo无果，有GCC，来个内核提权吧：

CVE-2021-4034秒了

![](./img-15.webp)