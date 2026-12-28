---
title: "HTB · Intelligence"
published: 2024-10-11T14:24:00.000+00:00
description: "根据端口开放情况进行判断，值得关注的端口：80、389、445、5985 先看445： 389： 那就只剩下80了： 只有一个documents目录，whatweb识别一下： 但是好像也没有历史漏洞，再看看这个pdf文件，发现可以枚举： 不"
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

根据端口开放情况进行判断，值得关注的端口：80、389、445、5985

先看445：

![](./img-04.webp)

389：

![](./img-05.webp)

那就只剩下80了：

![](./img-06.webp)

只有一个documents目录，whatweb识别一下：

![](./img-07.webp)

但是好像也没有历史漏洞，再看看这个pdf文件，发现可以枚举：

![](./img-08.webp)

不能挨个看吧，我挨个看了：

[http://10.10.10.248/documents/2020-06-04-upload.pdf](http://10.10.10.248/documents/2020-06-04-upload.pdf)

默认密码：

NewIntelligenceCorpUser9876

![](./img-09.webp)

拿到密码，想到的就是密码喷洒：

但是使用自带的字典失败了：

![](./img-10.webp)

但是有个地方是存在账号的，那就是文件的撰写人:

写个bash脚本，下载了2020年的所有文件：

![](./img-11.webp)

这里明白了，有相关工具如果提供了详细参数的，建议就使用详细参数看看吧：

应该是工具或者环境的问题，这里没法爆破成功：

![](./img-12.webp)

带上详细参数看看：

并非是密码错误，也是就说这个账号密码应该是正确的，只是请求kdc出错了：

![](./img-13.webp)

拿到了账号密码，但是看了一下

ldap和winrm都不能登录：

![](./img-14.webp)

试试smb:

![](./img-15.webp)

大概看了一下这个脚本，他说每5分钟执行一次，请求一些东西，但是怎么利用呢，猜测是relay，再接着看：

发现flag:

![](./img-16.webp)

后面看了一下wp，确实知识面欠缺，需要添加一个dns解析，而且域内是默认可以添加的，有合法身份即可：

添加dns记录后，relay:

![](./img-17.webp)

破解：

![](./img-18.webp)

不让登录：

![](./img-19.webp)

不过不要紧，正常渗透就行了：

![](./img-20.webp)

## 提权

bloodhound已经给出了比较完善的路线了：

python gMSADumper.py -u 'Ted.Graves' -p 'Mr.Teddy' -d 'intelligence.htb'

Users or groups who can read password for svc_int$:

> DC$itsupportsvc_int$:::e0dcda8d93bf71a6352ea7803c8f17f1svc_int$:aes256-cts-hmac-sha1-96:fd6235dbfd8a560d17433b22022633ed7188588277cf4d174f6582daf2c5333fsvc_int$:aes128-cts-hmac-sha1-96:059ae234e725682d00c3c278b3cff01b


![](./img-21.webp)

![](./img-22.webp)

![](./img-23.webp)