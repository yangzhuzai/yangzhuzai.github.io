---
title: "VulnHub · Bob1.0.1"
published: 2024-10-11T13:05:00.000+00:00
description: "这不会又是什么加密吧： 命令执行： 有拦截，但是 就可以绕过，反弹一个shell回来： 但是这里记得使用&让命令后台运行，要不然容易断开： 这里琢磨一下怎么提权： 这里其实考虑几个问题，systemctl这个命令的执行的目录路径是什么，能否"
category: "VulnHub"
tags: ["Linux", "Web漏洞", "Bypass"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

## 获取立足点

![](./img-04.webp)

![](./img-05.webp)

这不会又是什么加密吧：

![](./img-06.webp)

命令执行：

![](./img-07.webp)

有拦截，但是|就可以绕过，反弹一个shell回来：

![](./img-08.webp)

但是这里记得使用&让命令后台运行，要不然容易断开：

![](./img-09.webp)

## 提权

这里琢磨一下怎么提权：

这里其实考虑几个问题，systemctl这个命令的执行的目录路径是什么，能否劫持后面的程序路径：

![](./img-10.webp)

这个apache2 * *号的位置一般是重启，启动之类的操作，这里应该是有说法：

![](./img-11.webp)

但是居然没有server程序：

算了，2021-4034秒了

![](./img-12.webp)