---
title: "VulnHub · Orcus"
published: 2024-10-11T13:18:00.000+00:00
description: "看样子是开了samba先看看吧，无果： 80端口看看： 发现已知CMS 但是很可惜，已知漏洞利用失败了： 0c7aa37c1e5b7386c5d18dba80bb5d3b^118e4111302d35936b445390f58fb9f006"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

![](./img-04.webp)

![](./img-05.webp)

![](./img-06.webp)

## 渗透测试

看样子是开了samba先看看吧，无果：

![](./img-07.webp)

80端口看看：

发现已知CMS

![](./img-08.webp)

但是很可惜，已知漏洞利用失败了：

![](./img-09.webp)

_0c7aa37c1e5b7386c5d18dba80bb5d3b^118e4111302d35936b445390f58fb9f006cda2dd_0.file._maintenance.tpl.php

疑似线索：

![](./img-10.webp)

发现密码：

DEFINE ('DB_USER', 'dbuser');

DEFINE ('DB_PASSWORD', 'dbpassword');

DEFINE ('DB_HOST', 'localhost');

DEFINE ('DB_NAME', 'quizdb');

![](./img-11.webp)

![](./img-12.webp)

有绝对路径，但是没权限：

![](./img-13.webp)

通过数据库发现路径：

![](./img-14.webp)

需要设置一下，然后就可以进去了：

![](./img-15.webp)

![](./img-16.webp)

![](./img-17.webp)

## 提权

内核：

![](./img-18.webp)

NFS

当服务器中存在NFS共享，且开启了no_root_squash选项时，这时如果客户端使用的是root用户，那么对于共享目录来说，该客户端就有root权限，可以使用它来提升权限。

![](./img-19.webp)

![](./img-20.webp)

![](./img-21.webp)

挂载

![](./img-22.webp)

复制bash

![](./img-23.webp)

给权限：

![](./img-24.webp)

![](./img-25.webp)

./shell -p

![](./img-26.webp)