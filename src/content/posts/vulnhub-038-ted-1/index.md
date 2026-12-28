---
title: "VulnHub · Ted 1"
published: 2024-10-11T13:38:00.000+00:00
description: "看样子目录没扫出什么东西： 有些时候很想要报警啊，试了半天，没想到是要大写啊： 8C6976E5B5410415BDE908BD4DEE15DFB167A9C873FC4BB8A81F6F2AB448A918 文件包含： 远程文件包含尝试："
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

## 渗透

看样子目录没扫出什么东西：

![](./img-03.webp)

![](./img-04.webp)

有些时候很想要报警啊，试了半天，没想到是要大写啊：

8C6976E5B5410415BDE908BD4DEE15DFB167A9C873FC4BB8A81F6F2AB448A918

![](./img-05.webp)

文件包含：

![](./img-06.webp)

远程文件包含尝试：

http看样子是不行的：

![](./img-07.webp)

但是看这个是个simple file brower，会不会是走sftp协议的：

![](./img-08.webp)

可惜一直不让我看源码，一看就卡住：

![](./img-09.webp)

得用伪协议改一下

```
php://filter/read=convert.base64-encode/resource=
```

![](./img-10.webp)

弄是弄出来了，没发现可以利用的地方啊，代码审计吧：

[home.php](attachments/WEBRESOURCE0fbb1544939ce5af7e61843adabb2430home.php)

[authenticate.php](attachments/WEBRESOURCE8d7d8e88879da6e5d5fd4dc185d2ec92authenticate.php)

没看懂，这里是search了存放session的文件嘛，cookie里面的user_pref值会赋值给session里面的user_pref，这个代码我看懂了：

![](./img-11.webp)

但是这存放session的路径哪儿来的？？难不成是默认的？后面看了一下，还真的是:

Session的存储位置获取：一般是通过以下两种方式。

（1）通过[phpinfo](https://so.csdn.net/so/search?q=phpinfo&spm=1001.2101.3001.7020)的信息可以获取到Session的存储位置。phpinfo中的session.save_path存储的是Session的存放位置。通过phpinfo的信息获取到session.save_path为/var/lib/php/session。

（2）通过猜测默认的Session存放位置进行尝试。通常Linux下Session默认存储在/var/lib/php/session目录下。默认存储Session存放位置。

![](./img-12.webp)

直接PHP弹shell吧：

![](./img-13.webp)

## 提权

![](./img-14.webp)

![](./img-15.webp)