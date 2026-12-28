---
title: "VulnHub · Misdirection1"
published: 2024-10-11T14:10:00.000+00:00
description: "两个web端口，例行公事，目录扫描： 8080端口扫描结果： 80端口扫描极慢，先看了一下8080端口的扫描结果，发现一个命令行页？ 反弹shell，直接弹shell 弹不回来，远程下载webshell 反弹shell成功: 读取user."
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描：

![](./img-01.webp)


![](./img-02.webp)

## web渗透

两个web端口，例行公事，目录扫描：

8080端口扫描结果：

![](./img-03.webp)

80端口扫描极慢，先看了一下8080端口的扫描结果，发现一个命令行页？

![](./img-04.webp)

反弹shell，直接弹shell 弹不回来，远程下载webshell 反弹shell成功:

![](./img-05.webp)

## 提权

读取user.txt提示没有权限，然后sudo -l 发现可以无密码执行/bin/bash即可查看，并且成功提权到brexit

![](./img-06.webp)

### 发现passwd文件可写

![](./img-07.webp)

#### 生成密码

![](./img-08.webp)

#### 修改密码为这个：$1$ZytY2Uoj$1.aU20M/0/xD4Wo1ymW9Z0    Abcd1234

root:$1$ZytY2Uoj$1.aU20M/0/xD4Wo1ymW9Z0:0:0:root:/root:/bin/bash




这里修改文件极其诡异，VI盲改老是找不到正确的位置，sed命令修改也总是有问题，最后把passwd文件通过kali传输进去，直接覆盖掉就可以了

![](./img-09.webp)