---
title: "HTB · Return"
published: 2024-10-11T14:34:00.000+00:00
description: "简单看了一下端口开放情况，存在一个80 http端口，5985 winrn端口，445端口，389 ldap等。 域名：return.local 主机名：PRINTER 先看445吧： 失败，没有匿名共享 然后看ldap有没有匿名访问： 有"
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

简单看了一下端口开放情况，存在一个80 http端口，5985 winrn端口，445端口，389 ldap等。

域名：return.local

主机名：PRINTER

先看445吧：

失败，没有匿名共享

![](./img-04.webp)

然后看ldap有没有匿名访问：

有，匿名访问：

罗列用户名：

发现没有东西：

![](./img-05.webp)

看来目标应该是从80端口下手了，80端口是个打印机，用户名为svc-printer，多半是主机用户名了：

尝试进行密码爆破，失败了：

![](./img-06.webp)

AS-REP Roasting试一下

失败了：

![](./img-07.webp)

研究一下这个打印机怎么打：

NTLM relay:

居然直接成功了，还抓的明文密码：

![](./img-08.webp)

[LDAP] Cleartext Client   : 10.10.11.108

[LDAP] Cleartext Username : return\svc-printer

[LDAP] Cleartext Password : 1edFg43012!!

登录winrm，拿到flag

![](./img-09.webp)

使用bloodhound.py:

分析结果，其实只能通过本地提权来进行，然后利用dcsync达到域管理员组：

查看该成员的信息，可以发现该成员属于高价值目标组，SERVER [OPERATORS@RETURN.LOCAL](http://OPERATORS@RETURN.LOCAL)

![](./img-10.webp)

winpe:

![](./img-11.webp)

改组成员可以修改服务，我们可以创建一个服务来提权：

![](./img-12.webp)

提权成功：

![](./img-13.webp)

使用mimikatz进行dcsync获取admininstrator hash:

![](./img-14.webp)

使用administrator登录：

![](./img-15.webp)

## 总结

这台靶机的关键点在于ntlm中继和主机提权，其实不难