---
title: "VulnHub · DC9"
published: 2024-10-11T13:03:00.000+00:00
description: "这个靶机建议vm nat模式 2个端口，很清晰： 改一下hosts: 发现sql注入： 库名： Staff 表名： StaffDetails,Users 列名： UserID,Username,Password 数据： Position: "
category: "VulnHub"
tags: ["Linux", "Web漏洞"]
draft: false
lang: zh_CN
---
这个靶机建议vm nat模式

## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

## 渗透

2个端口，很清晰：

改一下hosts:

![](./img-04.webp)

发现sql注入：

![](./img-05.webp)

库名：

Staff

![](./img-06.webp)

表名：

StaffDetails,Users

![](./img-07.webp)

列名：

UserID,Username,Password

![](./img-08.webp)

数据：

Position: 1<br />Phone No: admin<br />Email: 856f5de590ef37314e7c3bdf6f8a66dc<br/>

![](./img-09.webp)

可解密：

transorbital1

![](./img-10.webp)

登录后台发现什么也没有：

![](./img-11.webp)

重新注入一个数据库：

users

![](./img-12.webp)

marym,julied,fredf,barneyr,tomc,jerrym,wilmaf,bettyr,chandlerb,joeyt,rachelg,rossg,monicag,phoebeb,scoots,janitor,janitor2

3kfs86sfd,468sfdfsd2,4sfd87sfd1,RocksOff,TC&TheBoyz,B8m#48sd,Pebbles,BamBam01,UrAG0D!,Passw0rd,yN72#dsd,ILoveRachel,3248dsds7s,smellycats,YR3BVxxxw87,Ilovepeepee,Hawaii-Five-0

至此，数据库里面的所有内容，应该都被看完了，好像文件也写不进去：

![](./img-13.webp)

好家伙，原来管理员界面有个文件不存在，提示是文件包含：

![](./img-14.webp)

然后就是我知识盲区了，读取/proc/sched_debug 来查看Linux系统中任务的调度情况：

发现一个叫做knockd的服务：

![](./img-15.webp)

而这个knockd服务是用来隐藏端口的：

Knockd（也称为敲门守护进程）**是一个基于网络的安全工具，用于实现一种简单而有效的端口伪装和访问控制机制。它允许用户通过在特定的顺序按“敲门”（发送特定的网络请求）来触发服务器上的特定行为。当正确的敲门序列完成后，服务器将解锁指定的端口或服务，从而允许客户端进行连接。

该服务的默认配置文件在/etc/knockd.conf下，利用文件包含进行读取：

打开ssh，7469,8475,9842

![](./img-16.webp)

可以使用knock客户端，也可以使用nmap进行逐个端口扫描：

![](./img-17.webp)

可以看到现在ssh打开了：

![](./img-18.webp)

刚刚看到了passwd，可以知道有哪些用户可以登录，然后sql注入获取到的账号密码刚好是对应的，所以直接爆破：

![](./img-19.webp)

## 提权

看了一圈，没有gcc，没有sudo，没有suid，没有计划任务，然后在家目录下面找到了这个：

![](./img-20.webp)

做了一个passwd2密码本，重新爆破一次：

![](./img-21.webp)

可以知道fredf是系统管理员，那么这个账户提权成功概率应该是要高一些的：

![](./img-22.webp)

sudo 权限：

![](./img-23.webp)

strings没有看出来什么东西，是个二进制可执行文件，但是根据提示可以知道，是python编写的：

![](./img-24.webp)

在系统中搜索源码文件：

源码的意思，其实比较简单，读取第一个文件的内容，复制到第二个文件里面：

![](./img-25.webp)

其实就是一个追加命令：

$1$1$Vx0Fbes5bJtXveDeV3s8e/

![](./img-26.webp)

用这玩意儿，替换原来root  x的位置：

然后删除中间那个root即可：

cxk:$1$1$Vx0Fbes5bJtXveDeV3s8e/:0:0::/root:/bin/bash

![](./img-27.webp)

![](./img-28.webp)

可以发现/etc/passwd后面多了一个cxk酶

![](./img-29.webp)