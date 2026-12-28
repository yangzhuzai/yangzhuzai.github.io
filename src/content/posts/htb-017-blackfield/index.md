---
title: "HTB · blackfield"
published: 2024-10-11T14:31:00.000+00:00
description: "值得关注服务：ldap\\smb\\5985 smb存在匿名登录： 这个文件夹好像是个人文件夹，这些文件名可能是用户名，接着看ldap，没有什么有效信息： 使用刚刚smb获取到信息，进行用户名枚举： 获得可用用户名三个： 有了用户名可以尝试AS"
category: "HTB"
tags: ["Windows", "域渗透"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

## 获取立足点

值得关注服务：ldap\smb\5985

smb存在匿名登录：

![](./img-04.webp)

这个文件夹好像是个人文件夹，这些文件名可能是用户名，接着看ldap，没有什么有效信息：

![](./img-05.webp)

使用刚刚smb获取到信息，进行用户名枚举：

获得可用用户名三个：

![](./img-06.webp)

有了用户名可以尝试AS-REP：

![](./img-07.webp)

破解成功：

#00^BlackKnight

support

![](./img-08.webp)

winrm登录失败：

![](./img-09.webp)

bloodhound.py看看吧：

但是并没给出什么有用的信息：

![](./img-10.webp)

psexec也失败了：

![](./img-11.webp)

kerberoasting：

![](./img-12.webp)

再次查看bloodhound：

![](./img-13.webp)

我们可以修改AUDIT2020用户的密码：

![](./img-14.webp)

登录smb:

![](./img-15.webp)

发现关键内容lsass.zip

![](./img-16.webp)

读了一堆hash:

![](./img-17.webp)

提取出来吧：

![](./img-18.webp)

使用crackmapexec来爆破smb以获取可用hash:

![](./img-19.webp)

bloodhound可以知道，这是BACKUP OPERATORS组的：

![](./img-20.webp)

通过查找信息，发现以下解释：

![](./img-21.webp)

同时还是远程管理组的：

![](./img-22.webp)

登录后，利用BACKUP OPERATORS组的权限，来备份

操作参考这个：

[https://gist.github.com/manesec/9e0e8000446b966d0f0ef74000829801](https://gist.github.com/manesec/9e0e8000446b966d0f0ef74000829801)

![](./img-23.webp)

![](./img-24.webp)

![](./img-25.webp)

![](./img-26.webp)