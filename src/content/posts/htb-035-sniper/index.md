---
title: "HTB · Sniper"
published: 2024-10-11T14:19:00.000+00:00
description: "值得关注端口：80、445： 445： 80： 发现文件包含： 经过测试远程文件包含不存在，那么该如何getshell呢？ 读取session文件： 发现里面有我们的名字，于是，我们可以在这里面写入webshell，反弹shell: 大概就"
category: "HTB"
tags: ["Windows"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

## 获取立足点

值得关注端口：80、445：

445：

![](./img-04.webp)

80：

![](./img-05.webp)

![](./img-06.webp)

发现文件包含：

![](./img-07.webp)

经过测试远程文件包含不存在，那么该如何getshell呢？

读取session文件：

![](./img-08.webp)

发现里面有我们的名字，于是，我们可以在这里面写入webshell，反弹shell:

大概就是传入nc，然后反弹：

![](./img-09.webp)

数据库账号密码：

![](./img-10.webp)

这个密码是Chris用户的密码：

![](./img-11.webp)

使用powershell弹个Chris的shell回来：

直接调用temp里面的失败了：

![](./img-12.webp)

得重新下一个到Chris的目录里面：

![](./img-13.webp)

## 提权

常规提权思路无果，需要信息收集：

![](./img-14.webp)

其实这里的意思是，让我们做一个帮助文档，然后会有人查看这个文档，结合downloads里面的chm文档，上面应该放置的就是这个文档，我们需要利用chm做一个payload：

![](./img-15.webp)

后续使用htmlhelp.exe来进行制作，然后就可以获取到administrator的ntlmhash进行破解即可：

![](./img-16.webp)