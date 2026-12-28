---
title: "VulnHub · lazysysadmin"
published: 2024-10-11T13:44:00.000+00:00
description: "这个靶机的网络环境建议直接使用自带的NAT，折腾了一会儿桥接，算了 大概看了一下开放端口和脚本扫描情况，大部分是常规端口，比较让人在意的是6667端口的irc服务，非常规服务，搜索了一下如何利用： 试了几个payload都不行： smb: "
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
这个靶机的网络环境建议直接使用自带的NAT，折腾了一会儿桥接，算了

## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

![](./img-04.webp)

## 渗透

大概看了一下开放端口和脚本扫描情况，大部分是常规端口，比较让人在意的是6667端口的irc服务，非常规服务，搜索了一下如何利用：

试了几个payload都不行：

![](./img-05.webp)

smb:

![](./img-06.webp)

挂载到本地慢慢看：

![](./img-07.webp)

疑似可用信息：

![](./img-08.webp)

![](./img-09.webp)

![](./img-10.webp)

mysql passwd:

admin

TogieMYSQL12345^^

![](./img-11.webp)

但是不让连：

![](./img-12.webp)

那就web渗透吧：

![](./img-13.webp)

wp疑似用户名？

![](./img-14.webp)

wpscan扫一下：

两个用户名没有插件：

![](./img-15.webp)

用刚刚收集的密码试了一下，果然，毕竟靶机名字叫lazysysadmin

![](./img-16.webp)

后台getsghell：

[http://192.168.1.138/wordpress/wp-content/themes/twentyfifteen/404.php](http://192.168.1.138/wordpress/wp-content/themes/twentyfifteen/404.php)

![](./img-17.webp)

## 提权

额，早该想到的，lazysysadmin

![](./img-18.webp)

![](./img-19.webp)

果然懒啊，sudo权限这样给：

![](./img-20.webp)