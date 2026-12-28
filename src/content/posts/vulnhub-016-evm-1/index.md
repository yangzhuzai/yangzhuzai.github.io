---
title: "VulnHub · EVM 1"
published: 2024-10-11T14:00:00.000+00:00
description: "好好好，已经连着三台都需要改网卡名称了，都喜欢用 WPscan，枚举用户： 爆破成功： sudo wpscan --url -P /usr/share/wordlists/rockyou.txt -U c0rrupt3d brain Use"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
好好好，已经连着三台都需要改网卡名称了，都喜欢用

## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

## 渗透测试

WPscan，枚举用户：

![](./img-03.webp)

爆破成功：

sudo wpscan --url [http://192.168.56.103/wordpress/](http://192.168.56.103/wordpress/) -P /usr/share/wordlists/rockyou.txt -U c0rrupt3d_brain

![](./img-04.webp)

Username: c0rrupt3d_brain, Password: 24992499

在编辑主题处可上传php反弹getsgell：

![](./img-05.webp)

此处路径为：/wordpress/wp-content/themes/twentysixteen/404.php

![](./img-06.webp)

## 提权

疑似root 密码：

![](./img-07.webp)

居然这么简单

![](./img-08.webp)