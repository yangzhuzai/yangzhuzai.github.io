---
title: "HTB · Tally"
published: 2024-10-11T14:17:00.000+00:00
description: "值得关注的服务： ftp、http、smb、mysql、winrm 先看ftp: smb： 只能看看http了： 我扫了半天也没扫出东西来，看了才知道，得用其他字典: /usr/share/wordlists/dirb/vulns/shar"
category: "HTB"
tags: ["Windows"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

![](./img-04.webp)

## 获取立足点

值得关注的服务：

ftp、http、smb、mysql、winrm

先看ftp:

![](./img-05.webp)

smb：

![](./img-06.webp)

只能看看http了：

![](./img-07.webp)

我扫了半天也没扫出东西来，看了才知道，得用其他字典:

/usr/share/wordlists/dirb/vulns/sharepoint.txt

![](./img-08.webp)

这三个都可以用：

![](./img-09.webp)

![](./img-10.webp)

发现文档：

![](./img-11.webp)

有密码了，但是好像没名字

![](./img-12.webp)

先试试，但是失败了，继续信息收集，通过删除#号前面的内容，可以成功看到信息：

![](./img-13.webp)

用户名为：ftp_user，同时告诉我们一个信息，他们会定时查看htlm文件，在Intranet文件夹中，可能可以钓鱼：

![](./img-14.webp)

发现用户名：

![](./img-15.webp)

![](./img-16.webp)

继续信息收集，发现一个keepass软件：

![](./img-17.webp)

这个软件好像是个密码保存软件：

![](./img-18.webp)

并且查询后发现存储的密码是可以破解的：

![](./img-19.webp)

simplementeyo    (tim)

![](./img-20.webp)

通过keepass2读取文件：

![](./img-21.webp)

winrm登录失败了，但是成功登录了smb，说实话，东西太多了，这样增加的难度我不是很喜欢：

在zz_Archived中发现密码：

![](./img-22.webp)

但是好像不对：

![](./img-23.webp)

在zz_Migration文件夹下面发现程序：

通过strings读取，发现新的账号密码：

UID=sa;PWD=GWE3V65#6KFH93@4GWTG2G;

![](./img-24.webp)

登录成功：

![](./img-25.webp)

可以使用xp_cmd执行命令：

![](./img-26.webp)

反弹shell:

使用nishang反弹：

![](./img-27.webp)

## 提权

上winpeass：

![](./img-28.webp)

可以尝试内核提权：

![](./img-29.webp)

烂土豆提权：

![](./img-30.webp)

![](./img-31.webp)