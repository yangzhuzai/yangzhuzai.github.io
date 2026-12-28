---
title: "VulnHub · bossplayersCTF 1"
published: 2024-10-11T14:01:00.000+00:00
description: "开机需要解决一下网络问题，这次是debian，配置文件为/etc/network/interface 打开页面提示有域名，修改hosts文件，sudocuong.com 再扫一次： bG9sIHRyeSBoYXJkZXIgYnJvCg== "
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
开机需要解决一下网络问题，这次是debian，配置文件为/etc/network/interface

## 端口扫描：

![](./img-01.webp)

## WEB渗透

![](./img-02.webp)

打开页面提示有域名，修改hosts文件，sudocuong.com

![](./img-03.webp)

再扫一次：

![](./img-04.webp)

bG9sIHRyeSBoYXJkZXIgYnJvCg==

![](./img-05.webp)

可能不是密码？

![](./img-06.webp)

然后是logs.php，没发现什么可用信息：

![](./img-07.webp)

发现线索，看起来有点像base64：

![](./img-08.webp)

多次解码后：

![](./img-09.webp)

![](./img-10.webp)

![](./img-11.webp)

值得一提这里可以使用wfuzz把cmd使出来：

sudo wfuzz -w /usr/share/wordlists/wfuzz/general/common.txt -u [http://sudocuong.com/workinginprogress.php?FUZZ=id](http://sudocuong.com/workinginprogress.php?FUZZ=id) --hw 36

![](./img-12.webp)

## 提权

![](./img-13.webp)

![](./img-14.webp)