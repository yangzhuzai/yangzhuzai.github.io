---
title: "VulnHub · sahu 1.1"
published: 2024-10-11T13:25:00.000+00:00
description: "有匿名登录 有加密： 不知道为啥不让破解： 尝试使用hashcat: 处理一下hash: 查询hash编号： 爆破，还是失败了： smb，无果： 只剩下80了： 开局只有一个目录，经过一堆扫描： 看到了这样一个页面： 收集密码： 爆破： 但"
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

有匿名登录

![](./img-04.webp)

有加密：

![](./img-05.webp)

不知道为啥不让破解：

![](./img-06.webp)

尝试使用hashcat:

处理一下hash:

![](./img-07.webp)

查询hash编号：

[https://hashcat.net/wiki/doku.php?id=example_hashes](https://hashcat.net/wiki/doku.php?id=example_hashes)

![](./img-08.webp)

爆破，还是失败了：

![](./img-09.webp)

smb，无果：

![](./img-10.webp)

只剩下80了：

开局只有一个目录，经过一堆扫描：

![](./img-11.webp)

看到了这样一个页面：

[http://192.168.5.104/H/A/R/Y/A/N/A/](http://192.168.5.104/H/A/R/Y/A/N/A/)

![](./img-12.webp)

收集密码：

![](./img-13.webp)

爆破：

![](./img-14.webp)

但是爆破了半天没有结果，再看看：

![](./img-15.webp)

试过了，这不是zip的密码，又几经波折，找到了首页的图片，这个图片有没有可能隐藏信息：

![](./img-16.webp)

拿到信息，提示让我们补全后两位：

![](./img-17.webp)

只能生成字典了，这里需要学习Crunch工具的使用方法：

[https://blog.csdn.net/qq_63844103/article/details/127979575](https://blog.csdn.net/qq_63844103/article/details/127979575)

大概就是，数字，字符，大小写字母的组合

![](./img-18.webp)

![](./img-19.webp)

这次就爆破成功了：

![](./img-20.webp)

发现内容：

![](./img-21.webp)

试密码：

![](./img-22.webp)

看名字是个ftp的，结果是个smb的：

![](./img-23.webp)

## 提权

看了一下history：

![](./img-24.webp)

秒了：

![](./img-25.webp)