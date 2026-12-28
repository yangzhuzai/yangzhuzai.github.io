---
title: "VulnHub · H.A.S.T.E 1"
published: 2024-10-11T13:21:00.000+00:00
description: "其实这里是看了WP了，在扫描的时候，其实是发现了SSI这个目录的，当时也搜了一下这个漏洞，但是没反应过来，同时也是由于这个漏洞之前没有接触过： 这里明显是执行了ls命令的： 同时还有提示： 文件命也暴露了一丝提示： 把上面的语句，复制一下："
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

![](./img-04.webp)

![](./img-05.webp)

其实这里是看了WP了，在扫描的时候，其实是发现了SSI这个目录的，当时也搜了一下这个漏洞，但是没反应过来，同时也是由于这个漏洞之前没有接触过：

这里明显是执行了ls命令的：

![](./img-06.webp)

同时还有提示：

![](./img-07.webp)

文件命也暴露了一丝提示：

![](./img-08.webp)

把上面的语句，复制一下：

可以发现执行不了有语法错误，且，是过滤了一些内容：

标准payload：

```
<!--#exec cmd="id" -->
```

![](./img-09.webp)

<!--#EXEC cmd="cat /etc/passwd" -->

![](./img-10.webp)

接下来就简单了，反弹shell:

![](./img-11.webp)

![](./img-12.webp)

![](./img-13.webp)

![](./img-14.webp)

## 提权

有gcc直接内核提权把：

![](./img-15.webp)