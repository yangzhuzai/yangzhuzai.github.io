---
title: "HTB · matis"
published: 2024-10-11T14:30:00.000+00:00
description: "值得关注的服务：smb\\ldap\\http\\mssql smb ldap 看8080了： 是两个xss： 再看1377： 打开是默认页面，目录扫描发现： 管理员名为admin： 文件名即为密码： 那么这个密码，可能是web、sql、ldap"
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

值得关注的服务：smb\ldap\http\mssql

smb

![](./img-04.webp)

ldap

![](./img-05.webp)

看8080了：

![](./img-06.webp)

是两个xss：

![](./img-07.webp)

再看1377：

打开是默认页面，目录扫描发现：

![](./img-08.webp)

管理员名为admin：

![](./img-09.webp)

文件名即为密码：

![](./img-10.webp)

![](./img-11.webp)

那么这个密码，可能是web、sql、ldap的：

web不行

![](./img-12.webp)

ldap没有账户，试试mssql先：

成功了：

![](./img-13.webp)

这里几个思路：1、收集数据库里面的数据；2、中继

中继出来，发现不让用：

![](./img-14.webp)

![](./img-15.webp)

第二次进行尝试的时候发现：

![](./img-16.webp)

xp_cmd也不让用，只能看看敏感信息了：

和user有关的表就三个，查起来很快：

james                J@m3s_P@ssW0rd!

![](./img-17.webp)

再次获得账户名密码，同样的，思路有几个，1、web；2、smb；3、ldap

smb看来没什么东西：

![](./img-18.webp)

web也登录失败：

![](./img-19.webp)

只剩下ldap了，直接使用bloodhound来看看吧：

这个用户是可以登录的，但是没有3389和5689开放啊：

![](./img-20.webp)

好像也没有什么好的线路了：

![](./img-21.webp)

根据目前的情况，无法登录，如果使用kerberoasting等方式也无法登录，那么只能想办法使用当前身份，直接获取到管理员的方式来获取权限：

ms14-068：

通过rpc获取sid:

![](./img-22.webp)

impacket:

python ../impacket/examples/goldenPac.py -dc-ip 10.10.10.52 -target-ip 10.10.10.52 htb.local/james:'J@m3s_P@ssW0rd!'@MANTIS.htb.local

![](./img-23.webp)