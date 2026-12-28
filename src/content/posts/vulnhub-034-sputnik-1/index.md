---
title: "VulnHub · Sputnik 1"
published: 2024-10-11T13:42:00.000+00:00
description: "这台靶机的端口很奇葩，而且三个HTTP，直接开始吧 先把看看nday漏洞，但是没发现有用的东西： 目录扫描发现有用的东西了.git目录： 稍微研究一下这个东西怎么利用： 到这里就误入歧途了，通过工具翻查了半天，然后没找到有用东西，最后无奈看"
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

这台靶机的端口很奇葩，而且三个HTTP，直接开始吧

先把看看nday漏洞，但是没发现有用的东西：

![](./img-04.webp)

目录扫描发现有用的东西了.git目录：

![](./img-05.webp)

稍微研究一下这个东西怎么利用：

![](./img-06.webp)

到这里就误入歧途了，通过工具翻查了半天，然后没找到有用东西，最后无奈看了WP，提示信息在这个文件里面：

![](./img-07.webp)

当时看过这个文件，然后看到了ROOT，但是一想没有开放ssh端口，所以就没管，没想到是因为克隆的其他人仓库导致的：

![](./img-08.webp)

然后把其他人的仓库克隆下来，再查看日志：

git log -p

![](./img-09.webp)

不过要吐槽一下，这谁知道是账号密码啊，难不成标准格式就长这样？

+sputnik:ameer_says_thank_you_and_good_job

![](./img-10.webp)

登录后台：

![](./img-11.webp)

到这里就可以用已知漏洞了

![](./img-12.webp)

这里需要处理一下pip2的问题：

```
wget https://bootstrap.pypa.io/pip/2.7/get-pip.py
sudo python2 get-pip.py
```

![](./img-13.webp)

然后下载模块：

![](./img-14.webp)

接着下载依赖：

![](./img-15.webp)

![](./img-16.webp)

![](./img-17.webp)

![](./img-18.webp)

修改一下代码：

![](./img-19.webp)

getshell:

![](./img-20.webp)

## 提权

秒了

![](./img-21.webp)

![](./img-22.webp)

![](./img-23.webp)