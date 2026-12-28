---
title: "VulnHub · Digitalworld.local(Development)"
published: 2024-10-11T13:12:00.000+00:00
description: "这个靶机不能扫，一扫就挂： 8080端口 看这个的意思： 发现信息： 挨个儿看吧： David 发现信息： 访问这个目录，可以发现： 那么，到现在，可能渗透才刚刚开始： 发现默认密码： 发现疑似用户名 然后反复尝试后，再次回到这个页面： g"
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

这个靶机不能扫，一扫就挂：

![](./img-04.webp)

![](./img-05.webp)

8080端口

看这个的意思：

![](./img-06.webp)

发现信息：

![](./img-07.webp)

挨个儿看吧：

David

![](./img-08.webp)

发现信息：

![](./img-09.webp)

![](./img-10.webp)

访问这个目录，可以发现：

![](./img-11.webp)

那么，到现在，可能渗透才刚刚开始：

发现默认密码：

![](./img-12.webp)

发现疑似用户名

![](./img-13.webp)

然后反复尝试后，再次回到这个页面：

![](./img-14.webp)

google真好用：

![](./img-15.webp)

这里记录了两个洞，一个文件包含，一个信息泄露：

文件包含，试了半天好像用不了，信息泄露是可以的：

![](./img-16.webp)

![](./img-17.webp)

试了一下intern成功了：

12345678900987654321

![](./img-18.webp)

## 提权

受限的shell，想办法先把这个绕了：

![](./img-19.webp)

echo os.system('/bin/bash')

![](./img-20.webp)

看看有哪些用户把：

![](./img-21.webp)

patrick的hash我们是知道的，只是刚刚没有解密：

![](./img-22.webp)

![](./img-23.webp)

![](./img-24.webp)