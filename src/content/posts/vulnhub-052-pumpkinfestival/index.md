---
title: "VulnHub · PumpkinFestival"
published: 2024-10-11T13:24:00.000+00:00
description: "21端口，可以匿名登录，发现一个可疑线索： PumpkinToken : 2d6dbbae84d724409606eddd9dd71265 80端口 发现可疑线索： Hey Jack! Thanks for choosing our loc"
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

21端口，可以匿名登录，发现一个可疑线索：

PumpkinToken : 2d6dbbae84d724409606eddd9dd71265

![](./img-04.webp)

80端口

![](./img-05.webp)

![](./img-06.webp)

发现可疑线索：

Hey Jack!

Thanks for choosing our local store. Hope you like the services.

Tracking code : 2542 8231 6783 486

-Regards

admin@pumpkins.local

![](./img-07.webp)

token?:

![](./img-08.webp)

浏览器携带看看，可能是用来访问其他几个页面的：

多次组合都发现失败了：

![](./img-09.webp)

然后修改了hosts文件

![](./img-10.webp)

再次访问：

又发现一个token:

PumpkinToken : 06c3eb12ef2389e2752335beccfb2080

![](./img-11.webp)

wpscan:

![](./img-12.webp)

cewl收集的字典爆破失败了，用rockyou挂着爆破吧：

![](./img-13.webp)

![](./img-14.webp)

然后再对[http://pumpkins.local](http://pumpkins.local)进行一次扫描：

![](./img-15.webp)

发现这么一个东西：

K82v0SuvV1En350M0uxiXVRTmBrQIJQN78s

这些东西到底要怎么用呢？

![](./img-16.webp)

最后没法了，看WP了，说这个东西是base62，之前我试过CyberChef的智能破解，但是没破解出来：

![](./img-17.webp)

服了：

morse & jack : Ug0t!TrIpyJ

![](./img-18.webp)

登录wordpress:

又发现一个token:

PumpkinToken : 7139e925fd43618653e51f820bc6201b

![](./img-19.webp)

尝试getshell失败，后面又看了wp，不是我吐槽，我是真没想到这是密码：

![](./img-20.webp)

但是，讲道理我是用过cewl收集密码，然后用wpscan去爆破的，这个不应该啊，然后我看了一下cewl收集的字典：

收集是收集了的，但是：没有！

![](./img-21.webp)

然后登录admin:

又是一个token，但是这个东西有什么用吗？

PumpkinToken : f2e00edc353309b40e1aed18e18ab2c4

![](./img-22.webp)

本来以为拿到了admin就能getshell了，但是兜兜转转好像还是不行，

给我说，可以用harry去爆破ftp，我觉得以后不太能直接用cewl了，感觉没有手动的好用：

密码为yrrah

![](./img-23.webp)

套了一层又一层的目录，被我找到一个data.txt以及又一个token,

![](./img-24.webp)

好像是个压缩包

![](./img-25.webp)

这个压缩包解压也是一层套一层：

先是tar、然后是bzip2、然后是tar

![](./img-26.webp)

看样子是二进制文件：

![](./img-27.webp)

之前遇到过：

![](./img-28.webp)

然后登录又发现这样的问题：

![](./img-29.webp)

经过排错，发现是ssh版本的问题，这样的问题在打靶机的过程中不少见，但是每次遇到报错都容易误导人：

echo "PubkeyAcceptedKeyTypes +ssh-rsa" | sudo  tee -a /etc/ssh/ssh_config

![](./img-30.webp)

![](./img-31.webp)

## 提权

这靶机打的时间有点长，人都打懵了，我sudo  -l，琢磨着半天，我没密码啊，没想到我其实是有密码的：

Ug0t!TrIpyJ

![](./img-32.webp)

反弹shell:

![](./img-33.webp)

![](./img-34.webp)

## 总结

相当长一段时间没有写总结了，主要是之前的靶机没有太多总结的必要，这个靶机的难度我觉得主要有两个，一个是base62的加密，一个是海量的信息，很容易产生误导，由此让我觉得必须做一个比较规范的操作方法才更好，让思路不存在死角。