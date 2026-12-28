---
title: "VulnHub · pWnOS2.0"
published: 2024-10-11T13:07:00.000+00:00
description: "这台靶机建议本地开nat进行攻击 有sql注入waf? 接着看： 可能有漏洞： 下载1191.pl perl运行可能会出错 /var下面有数据库连接文件： 也是root密码："
category: "VulnHub"
tags: ["Linux", "Web漏洞"]
draft: false
lang: zh_CN
---
这台靶机建议本地开nat进行攻击

## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

## 渗透

![](./img-04.webp)

![](./img-05.webp)

有sql注入waf?

![](./img-06.webp)

接着看：

![](./img-07.webp)

![](./img-08.webp)

可能有漏洞：

![](./img-09.webp)

下载1191.pl

perl运行可能会出错

```
sudo apt install libswitch-perl
```

![](./img-10.webp)

![](./img-11.webp)

![](./img-12.webp)

![](./img-13.webp)

## 提权

/var下面有数据库连接文件：

也是root密码：

![](./img-14.webp)