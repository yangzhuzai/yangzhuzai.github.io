---
title: "VulnHub · RickdiculouslyEasy1"
published: 2024-10-11T13:06:00.000+00:00
description: "疑似密码： Morty winter 命令执行： 但是绕不过： 只能试着读文件了： root RickSanchez Morty Summer 尝试登录： 这个机器上面全是这个猫猫图，多半是不会让我们这样方便的提权了，不喜欢ctf 挨个到家"
category: "VulnHub"
tags: ["Linux", "Web漏洞"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

## 获得立足点

疑似密码：

Morty

winter

![](./img-04.webp)

命令执行：

![](./img-05.webp)

![](./img-06.webp)

![](./img-07.webp)

但是绕不过：

只能试着读文件了：

![](./img-08.webp)

root

RickSanchez

Morty

Summer

尝试登录：

![](./img-09.webp)

## 提权

这个机器上面全是这个猫猫图，多半是不会让我们这样方便的提权了，不喜欢ctf

![](./img-10.webp)

挨个到家目录下面翻查：

![](./img-11.webp)

用scp拷贝到本地：

发现zip密码：

![](./img-12.webp)

解开，注意这个flag，其实是safe命令的参数：

![](./img-13.webp)

后面到spluttered的家目录下面，可以发现safe程序：

![](./img-14.webp)

这里提示Ricks的密码：

![](./img-15.webp)

一个大写字母，一个数字，和一个老乐队里面的单词：

百度百科：

![](./img-16.webp)

也就是说关键词为

用crunch生成字典：

crunch 7 7 -t ,%Flesh>passwd.txt

7 7 是指定长度为7到7

-t是指定模板

,代表大写字母

%代表数字

![](./img-17.webp)

爆破

![](./img-18.webp)

sudo提权

![](./img-19.webp)

cat 命令被修改了，应该是：

![](./img-20.webp)