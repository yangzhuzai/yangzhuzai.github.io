---
title: "VulnHub · Escalate_Linux1"
published: 2024-10-11T12:57:00.000+00:00
description: "smb: http： url编码后，直接反弹shell: 根据描述来看，这个靶机主要就是看的提权： 有GCC，先秒了再说： NFS提权： 挂载： 复制bash: 给suid权限："
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

## 渗透

smb:

![](./img-03.webp)

http：

![](./img-04.webp)

![](./img-05.webp)

url编码后，直接反弹shell:

![](./img-06.webp)

## 提权

根据描述来看，这个靶机主要就是看的提权：

有GCC，先秒了再说：

![](./img-07.webp)

NFS提权：

![](./img-08.webp)

挂载：

![](./img-09.webp)

复制bash:

![](./img-10.webp)

![](./img-11.webp)

给suid权限：

![](./img-12.webp)

![](./img-13.webp)