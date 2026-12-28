---
title: "HTB · Aero"
published: 2024-10-11T14:22:00.000+00:00
description: "单从靶机的端口开放情况来看，只有80端口开放，web渗透获取立足点，或者有knockd？但是这不是linux，暂且看看吧，没有什么头绪，不是现场的框架，也没有其他端口开放，同时没有其他目录和域名，后面看了一下WP。 windows 主题 t"
category: "HTB"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

## 获取立足点

单从靶机的端口开放情况来看，只有80端口开放，web渗透获取立足点，或者有knockd？但是这不是linux，暂且看看吧，没有什么头绪，不是现场的框架，也没有其他端口开放，同时没有其他目录和域名，后面看了一下WP。

windows 主题 themes

是有个win11的主题漏洞，研究一下怎么打吧：

git clone [https://github.com/Jnnshschl/CVE-2023-38146.git](https://github.com/Jnnshschl/CVE-2023-38146.git)

![](./img-04.webp)

python3 -m pip install -r requirements.txt

![](./img-05.webp)

sudo apt-get install g++-mingw-w64-x86-64

![](./img-06.webp)

运行：

这里的IP和端口都是本地IP端口：

![](./img-07.webp)

开启监听：

![](./img-08.webp)

上传：

![](./img-09.webp)

可能要多尝试几次：

后台应该是个计划任务，对于这些非服务端的攻击，其实真的很难有现成的复现资料：

![](./img-10.webp)

## 提权

![](./img-11.webp)

那个ps1脚本看起来就是触发脚本，然后那个pdf的内容是再提示漏洞：

![](./img-12.webp)

去github找现成的：

[https://github.com/duck-sec/CVE-2023-28252-Compiled-exe](https://github.com/duck-sec/CVE-2023-28252-Compiled-exe)

![](./img-13.webp)

使用msf生成一个木马，然后nc监听即可：

.\exploit.exe 1208 1 cxk.exe，比较简单

![](./img-14.webp)