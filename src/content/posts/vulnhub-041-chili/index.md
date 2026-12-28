---
title: "VulnHub · Chili"
published: 2024-10-11T13:35:00.000+00:00
description: "21端口匿名登录失败吗，那就只能看80端口了： 80端口和图片大致看了一下，没有发现隐藏信息，然后就用cewl收集了一下账户密码，但是这里有个地方没考虑到，那就是chili开头是大写，然后这里应该尝试改成小写： 然后用hydra进行爆破即可"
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

21端口匿名登录失败吗，那就只能看80端口了：

![](./img-04.webp)

80端口和图片大致看了一下，没有发现隐藏信息，然后就用cewl收集了一下账户密码，但是这里有个地方没考虑到，那就是chili开头是大写，然后这里应该尝试改成小写：

![](./img-05.webp)

然后用hydra进行爆破即可，但是这里完了截图，爆破出来应该是a1b2c3d4:

![](./img-06.webp)

看到当前是chili的家目录，第一反应是写密钥，但是很可惜，可以开放ssh服务：

![](./img-07.webp)

从web入手，写shell吧：

可以发现.nano目录是具有权限的，然后直接把反弹shell的php代码上传上去即可，记得给木马执行权限，直接给777：

![](./img-08.webp)

## 提权

passwd文件可写：

![](./img-09.webp)

chili用户是可以切换的，直接改passwd文件密码吧，密码Abcd1234

```
root:$1$ZytY2Uoj$1.aU20M/0/xD4Wo1ymW9Z0:0:0:root:/root:/bin/bash
```

![](./img-10.webp)

![](./img-11.webp)