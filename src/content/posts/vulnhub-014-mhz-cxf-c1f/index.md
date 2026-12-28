---
title: "VulnHub · mhz_cxf c1f"
published: 2024-10-11T14:02:00.000+00:00
description: "该靶机和靶机4问题一样，需要修改网卡配置文件才能获取到IP地址，修改方式一样 目录扫描： first stage:flagitifyoucan1234 尝试登录，说实话有点意外，这么简单？ 看了一圈，没发现提权点，看home目录下还有一个用"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
该靶机和靶机4问题一样，需要修改网卡配置文件才能获取到IP地址，修改方式一样

## 端口扫描

![](./img-01.webp)

## web渗透

目录扫描：

![](./img-02.webp)

![](./img-03.webp)

first_stage:flagitifyoucan1234

尝试登录，说实话有点意外，这么简单？

![](./img-04.webp)

## 提权

看了一圈，没发现提权点，看home目录下还有一个用户，可能需要再切换一些用户?

后面卡住没办法了，看了WP，我大概也猜到了是家目录下的图片有隐藏信息，但是这一块儿的知识确实较为欠缺。这里隐藏图片信息的获取方式：

steghide工具：

![](./img-05.webp)

提取

```
sudo steghide extract -sf xxx
```

![](./img-06.webp)

![](./img-07.webp)

![](./img-08.webp)

## 总结

在知道如何提取图片隐藏信息的情况下，该靶机几乎就没有难度了