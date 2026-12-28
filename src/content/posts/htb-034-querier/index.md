---
title: "HTB · Querier"
published: 2024-10-11T14:20:00.000+00:00
description: "值得关注的端口：445、1433、5985 445： 用户名：Luis 不知道为啥，打开是空的： 但是在windows中打开，发现好像是存在宏： 使用unzip工具进行提取即可，在提取出来的文件中，可以发现： reporting PcwTW"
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

值得关注的端口：445、1433、5985

445：

![](./img-04.webp)

用户名：Luis

![](./img-05.webp)

不知道为啥，打开是空的：

![](./img-06.webp)

但是在windows中打开，发现好像是存在宏：

![](./img-07.webp)

使用unzip工具进行提取即可，在提取出来的文件中，可以发现：

reporting

PcwTWTHRwryjc$c6

![](./img-08.webp)

登录成功：

![](./img-09.webp)

xp_cmd无法开启，试着中继了hash:

![](./img-10.webp)

破解成功：

corporate568     (mssql-svc)

![](./img-11.webp)

但是登录失败了：

![](./img-12.webp)

试试psexec，也失败了：

![](./img-13.webp)

使用新的账户登录MSSQL：

xp_cmd开启成功：

![](./img-14.webp)

通过smb共享，反弹shell回来：

![](./img-15.webp)

## 提权

winpe,

看起来是打了补丁的，但还是看一下有没有比较好提权的把：

![](./img-16.webp)

好像没有，看看其他的：

![](./img-17.webp)

简单查了一下，好像是可以提权的：

![](./img-18.webp)

接着看：

![](./img-19.webp)

失败了：

![](./img-20.webp)

psexec，成功了：

![](./img-21.webp)