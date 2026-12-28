---
title: "HTB · Sauna"
published: 2024-10-11T14:33:00.000+00:00
description: "基本信息：主机名：SAUNA，域名：EGOTISTICAL-BANK.LOCAL 大致看了一下端口开放情况，主要是445\\389\\5985\\80比较关键： 先看80： 看样子是个金融贷款公司，可能有漏洞？ 然后是445，不存在匿名访问： 然"
category: "HTB"
tags: ["Windows", "域渗透"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

基本信息：主机名：SAUNA，域名：EGOTISTICAL-BANK.LOCAL

## 获取立足点

大致看了一下端口开放情况，主要是445\389\5985\80比较关键：

先看80：

看样子是个金融贷款公司，可能有漏洞？

然后是445，不存在匿名访问：

![](./img-04.webp)

然后是389，看看有没有匿名枚举，有的：

![](./img-05.webp)

试试:

![](./img-06.webp)

失败了：

![](./img-07.webp)

然后用kerbrute看看这些用户是否是可用的，发现没有可用的用户，那么只能说ldap泄露的账户不完全正确：

![](./img-08.webp)

那么只能试试cewl获取的信息是否正确了，有一个用户：sauna

![](./img-09.webp)

这个用户也失败了：

![](./img-10.webp)

cewl可能不太行，试试手动：

首字母+名字

![](./img-11.webp)

AS-REP成功：

![](./img-12.webp)

破解hash:

Thestrokes23     ($krb5asrep$FSmith@EGOTISTICAL-BANK.LOCAL)

![](./img-13.webp)

由于5985的存在，可用winrm:

![](./img-14.webp)

## 提权

bloodhound和winpeass操作：

疑似可以提权，但是好像没有配合的地方：

![](./img-15.webp)

然后看看bloodhound，不知道为什么，使用exe输出的内容无法上传分析，使用py 生成的可以：

![](./img-16.webp)

那么关键就是他了：

SVC_LOANMGR

![](./img-17.webp)

Kerberoasting失败：

![](./img-18.webp)

再仔细看看内容：

原来有密码：

DefaultDomainName             :  EGOTISTICALBANK

DefaultUserName               :  EGOTISTICALBANK\svc_loanmanager

DefaultPassword               :  Moneymakestheworldgoround!

![](./img-19.webp)

我服了，这里没注意看，硬是没发现，名字不一样，我拿着上面的名字一直打，一直打不成功：

![](./img-20.webp)