---
title: "HTB · Reel"
published: 2024-10-11T14:28:00.000+00:00
description: "值得关注的服务：ftp\\ssh\\smb 先看ftp: 有匿名登录，发现信息： 里面的信息大致理解为： 有程序回记录hash，然后上传到documents下的文件将会被查看，然后是操作记录？ 接着看smb: ssh目前没有其他信息，就不查看了"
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

值得关注的服务：ftp\ssh\smb

先看ftp:

有匿名登录，发现信息：

![](./img-04.webp)

里面的信息大致理解为：

有程序回记录hash，然后上传到documents下的文件将会被查看，然后是操作记录？

![](./img-05.webp)

接着看smb:

![](./img-06.webp)

ssh目前没有其他信息，就不查看了，研究一下上面写的rtf格式的文件：

![](./img-07.webp)

了解了一下，RTF格式的文档也能调用宏来进行攻击：

[https://github.com/bhdresh/CVE-2017-0199](https://github.com/bhdresh/CVE-2017-0199)

![](./img-08.webp)

这里的意思是，可以让rtf格式的文档来下载HTA文件执行，hta再进行上线，然后发现前面理解好像有些问题

FTP并没有上传权限：

![](./img-09.webp)

呐意思其实是向文件创建人的邮箱发信息：

因为25端口开放的：

![](./img-10.webp)

配置Empire，生成hta：

![](./img-11.webp)

发送邮件：

![](./img-12.webp)

![](./img-13.webp)

成功反弹shell:

![](./img-14.webp)

别的不谈，这玩意儿，延迟是真的高：

![](./img-15.webp)

## 提权

当前在域内：

![](./img-16.webp)

上bloodhound把：

不让用：

![](./img-17.webp)

继续信息收集，桌面上有一个cred.xml文件

该文件是 PSCredential 对象当中

可以通过powershell恢复：

$credential = import-clixml -path c:\Users\nico\Desktop\cred.xml;$credential.GetNetworkCredential().username;$credential.GetNetworkCredential().password




![](./img-18.webp)

成功获取到了用户名密码：

Tom

1ts-mag1c!!!

通过剩下的ssh进行登录：

![](./img-19.webp)

奇怪的是，不允许使用其他程序，但是机器上默认存在bloodhound的文件夹：

![](./img-20.webp)

下载里面的csv文件，然后筛选当前用户：

![](./img-21.webp)

发现tom用户对claire有WriteOwner权限：

![](./img-22.webp)

这个用户拥有Backup_Admins组的WriteDacl权限：

![](./img-23.webp)

自带的Powerview倒是可以用：

通过claire有WriteOwner权限，修改权限，修改密码：

![](./img-24.webp)

登录claire：

![](./img-25.webp)

由于拥有WriteDacl权限，我们可以把自己添加进去：

![](./img-26.webp)

当前用户登录进去，发现对admininstrator目录有读取权限：

![](./img-27.webp)

直接查看root发现失败：

![](./img-28.webp)

但是desktop目录下存在很多东西：

![](./img-29.webp)

把所有文件读取，然后丢到文件夹里面就可以查看关键词：

![](./img-30.webp)

提权成功：

![](./img-31.webp)