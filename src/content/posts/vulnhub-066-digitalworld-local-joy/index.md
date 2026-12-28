---
title: "VulnHub · Digitalworld.local(JOY)"
published: 2024-10-11T13:10:00.000+00:00
description: "21端口： 用mget给全部下下来了： 用户名 Patrick 提示信息，或者账号密码？ 80端口查了一下，是个入侵检测： 并且没有远程漏洞： 后面又没思路了，看了wp，这个地方涉及FTP和telnet的区别： telnet连接后，用户主机"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

![](./img-04.webp)

## 渗透

21端口：

用mget给全部下下来了：

![](./img-05.webp)

用户名

Patrick

![](./img-06.webp)

提示信息，或者账号密码？

![](./img-07.webp)

80端口查了一下，是个入侵检测：

并且没有远程漏洞：

![](./img-08.webp)

后面又没思路了，看了wp，这个地方涉及FTP和telnet的区别：

telnet连接后，用户主机实际成为远程TELNET服务器的一个虚拟终端（或称是哑终端），一切服务完全在远程服务器上执行，但用户决不能从远程服务器中下载或上传文件，或拷贝文件到用户主机中来。

ftp则不同，它是采用客户机/服务器模式，用户能够操作FTP服务器中的目录，上传或下载文件，但用户不能请求服务器执行某个文件。

site cpfr /home/patrick/version_control

site cpto /home/ftp/download/version_control

![](./img-09.webp)

![](./img-10.webp)

这里有几个关键信息：

ProFTPd: 1.3.5

/var/www/tryingharderisjoy

![](./img-11.webp)

查看版本漏洞信息：

![](./img-12.webp)

![](./img-13.webp)

![](./img-14.webp)

![](./img-15.webp)

![](./img-16.webp)

![](./img-17.webp)

## 提权

![](./img-18.webp)

patrick:apollo098765

![](./img-19.webp)

经过多次尝试：

![](./img-20.webp)

别改sudoers文件，要出问题，改passwd文件：

```
root:$1$ZytY2Uoj$1.aU20M/0/xD4Wo1ymW9Z0:0:0:root:/root:/bin/bash
```

![](./img-21.webp)

![](./img-22.webp)

![](./img-23.webp)