---
title: "HTB · Forest"
published: 2024-10-11T14:35:00.000+00:00
description: "smb无法利用，但是ldap存在匿名访问： 查询所有用户： ldapsearch -x -H ldap://10.10.10.161:389 -u '' -w '' -b \"DC=htb,DC=local\" \"(&(objectCatego"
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

smb无法利用，但是ldap存在匿名访问：

![](./img-04.webp)

查询所有用户：

ldapsearch -x -H ldap://10.10.10.161:389 -u '' -w '' -b "DC=htb,DC=local" "(&(objectCategory=person)(objectClass=user))" |grep dn

![](./img-05.webp)

经过一段处理：

把用户名提取出来：

![](./img-06.webp)

拿到所有的用户名，几个想法：1、密码喷洒；2、AS-REP Roasting

用impacket工具包的GetNPUsers.py进行爆破，尝试获取hash

python ../impacket/examples/GetNPUsers.py -dc-ip 10.10.10.161 -usersfile username.txt -format john htb.local/

发现可用：

![](./img-07.webp)

破解hash:

s3rvice          ($krb5asrep$svc-alfresco@HTB.LOCAL)

![](./img-08.webp)

5985开启，可用通过winrm getshell:

![](./img-09.webp)

![](./img-10.webp)

## 提权

使用bloodhunnd:

![](./img-11.webp)

发现两条路径：

第一条是，CanPSRemote，通过登录来获取域管理员权限，但是前提是使用本地提权，然后DCSYNC，但是这条路不完全有效，后面看了一下，似乎不让读取系统信息，也就不要太好本地提权了：

![](./img-12.webp)

第二条是通过EXCHANGE WINDOWS PERMISSIONS@HTB.LOCALL这个组有完全控制权：bloodhound给的建议是给用户添加dcsync权限：

![](./img-13.webp)

那么如何进入EXCHANGE WINDOWS PERMISSIONS@HTB.LOCALL组呢：

bloodhound告诉我们，SVC-ALFRESCO@HTB.LOCAL是可以通过添加账户来进入这个组的：

![](./img-14.webp)

![](./img-15.webp)

也就是说，我们可以赋予一个用户dcsync权限：

先使用SVC-ALFRESCO@HTB.LOCAL创建一个属于EXCHANGE WINDOWS PERMISSIONS@HTB.LOCAL组的用户：

![](./img-16.webp)

赋予dcsync权限：

![](./img-17.webp)

不知道哪里有问题，secretsdump失败了，使用powershell脚本试试：

![](./img-18.webp)

看来是权限没给上，再研究一下：

![](./img-19.webp)

给上了，这次导出hash成功了：

![](./img-20.webp)

hash登录：

wmiexec.py administrator@10.10.10.161 -hashes 'aad3b435b51404eeaad3b435b51404ee:32693b11e6aa90eb43d32c72a07ceea6'

![](./img-21.webp)

a3c166fcef465897b552ea3f9d2c1eba

![](./img-22.webp)

## 总结

### 这个靶场的核心是使用bloodhound，对**bloodhound的使用和理解有一定要求，如果有域内扎实权限基础的话，会更好打一些**