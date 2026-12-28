---
title: "VulnHub · Sunset Twilight"
published: 2024-10-11T13:39:00.000+00:00
description: "21匿名登录失败： mysql无密码直接登录成功，翻查敏感信息： 不允许写入： 数据库也没有其他信息了，暂时先放一下，看一下smb，疑似根目录： 挂载下来，慢慢看： 用户名：miguel 翻查敏感目录，发现web目录存在写入权限： 反弹sh"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

## 渗透

21匿名登录失败：

![](./img-04.webp)

mysql无密码直接登录成功，翻查敏感信息：

![](./img-05.webp)

不允许写入：

![](./img-06.webp)

数据库也没有其他信息了，暂时先放一下，看一下smb，疑似根目录：

![](./img-07.webp)

挂载下来，慢慢看：

![](./img-08.webp)

用户名：miguel

![](./img-09.webp)

翻查敏感目录，发现web目录存在写入权限：

![](./img-10.webp)

![](./img-11.webp)

反弹shell:

![](./img-12.webp)

## 提权

![](./img-13.webp)

![](./img-14.webp)

![](./img-15.webp)

跑完一圈脚本后，咋感觉提权点有点多呢：

这个密码看起来是破解出来了，咋用不了呢：

![](./img-16.webp)

算了，用openssl生成一个passwd的密码，然后修改passwd文件，就可以提权了：

```
root:$1$ZytY2Uoj$1.aU20M/0/xD4Wo1ymW9Z0:0:0:root:/root:/bin/bash
```

密码Abcd1234

![](./img-17.webp)

![](./img-18.webp)

![](./img-19.webp)

邪门儿，我咋先拿了root再拿的用户权限呢，我去看看其他人咋做的

其他人是web渗透拿到的，但是好像也没去拿用户权限

![](./img-20.webp)