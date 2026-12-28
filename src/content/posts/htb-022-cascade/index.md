---
title: "HTB · cascade"
published: 2024-10-11T14:26:00.000+00:00
description: "端口扫描就出现问题了，不让扫描？ 最开始7000速率不行，改成2000就可以了： 关键端口开放情况，445、389、3268、5985 有匿名访问： 获取了用户名，可以尝试密码喷洒，或者AS-REP Roasting： 失败了，但是这里面密"
category: "HTB"
tags: ["Windows", "域渗透"]
draft: false
lang: zh_CN
---
## 端口扫描

端口扫描就出现问题了，不让扫描？

最开始7000速率不行，改成2000就可以了：

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

## 获取立足点

关键端口开放情况，445、389、3268、5985

![](./img-04.webp)

![](./img-05.webp)

有匿名访问：

![](./img-06.webp)

获取了用户名，可以尝试密码喷洒，或者AS-REP Roasting：

失败了，但是这里面密码喷洒一般很少：

![](./img-07.webp)

查看用户所有信息：

![](./img-08.webp)

发现密码：

r.thompson

rY4n5eva

![](./img-09.webp)

winrm登录失败，回头看smb:

![](./img-10.webp)

翻查了一圈，把所有东西都下载下来了：

![](./img-11.webp)

新用户？

![](./img-12.webp)

别的不说，在目前的情况下，我认为这些文件里面，应该是存在登录成功的方式的：

破解vnc的密码：

![](./img-13.webp)

用户名为：

![](./img-14.webp)

登陆成功：

![](./img-15.webp)

## 提权

bloodhound：

好像没路子：

![](./img-16.webp)

看看winpe:

![](./img-17.webp)

![](./img-18.webp)

好像没有头绪，应该是得继续信息收集：

再去使用s.smith登录smb:

![](./img-19.webp)

发现db文件：

![](./img-20.webp)

发现是sqllite文件：

![](./img-21.webp)

sqlitebrowser Audit.db：

![](./img-22.webp)

这个文件识别了一下，好像破解不了，需要逆向：

核心是这两个文件：

![](./img-23.webp)

.net开发的：

![](./img-24.webp)

用dnSpy逆向：

密码在这一步进行解密：

![](./img-25.webp)

点进去：

![](./img-26.webp)

加密方式、密钥、偏移量都有了：

[https://www.fly63.com/tool/cipher/](https://www.fly63.com/tool/cipher/)

在线解密：

w3lc0meFr31nd

![](./img-27.webp)

远程管理组，应该可以登录：

![](./img-28.webp)

再次bloodhound查询：

也没有明显的路径：

![](./img-29.webp)

再次peass:

也没发现什么东西：

![](./img-30.webp)

查看该用户权限:

属于：AD Recycle Bin组

简单查了一下：

![](./img-31.webp)

![](./img-32.webp)

查看已经删除了的用户：

Get-ADObject -filter 'isDeleted -eq $true -and name -ne "Deleted Objects"' -includeDeletedObjects

这是之前的文件里面提到了的：

![](./img-33.webp)

获取该用户的详细信息：

Get-ADObject -filter { SAMAccountName -eq "TempAdmin" } -includeDeletedObjects -property *

![](./img-34.webp)

密码是：

baCT3r1aN00dles

![](./img-35.webp)

之前的文章里面说到，这个密码是管理员密码：

![](./img-36.webp)

## 总结：

这个靶机涉及的东西有点多，包括对ldap的理解、简单的逆向分析、细心的信息收集等。

流程和思路梳理：

1、端口扫描速率过会导致扫不出来，得降低速率。

2、LDAP匿名访问，需要查询详细的用户信息，通过工具windapsearch.py实现，效果较好

3、获取到一个普通用户r.thompson，但是该用户无法登录winrm，只能另寻他法，使用该用户登录smb

4、通过smb发现一些信息，其中包括tempadmin的密码是管理员密码、vnc注册表文件

5、通过VNC注册表文件恢复，复原出密码，存在与s.smith 目录下，为该用户的密码

6、s.smith可以登录winrm，但是该主机任然无法主机提权或者bloodhound有路线到domain admin

7、再次回到smb，使用s.smith账户，进入audit目录，该目录下存在db文件，但是加密状态

8、使用dnspy反编译.net程序，得到解密的偏移量和密钥，成功破解db密码，获得arksvc账户

9、再次登录winrm，发现该账户存在AD Recycle Bin组内，这个是负责回收站功能的组

10、通过这个组权限，成功获取到已经删除了的账户tempadmin的密码

11、使用该密码成功登录administrator