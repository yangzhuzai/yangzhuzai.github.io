---
title: "VulnHub · FOWSNIFF1"
published: 2024-10-11T13:49:00.000+00:00
description: "要改网络 官网有相关提示，说密码泄露了，twitter账号上可能有线索： 去twitter上搜相关账号，结果发现相关链接404了： 只能网上找现成的WP上的图片了，里面说这是POP邮箱服务的账号密码： 捡回我的AWK命令处理一下数据： 本地"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
要改网络

## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

## web渗透

![](./img-03.webp)

官网有相关提示，说密码泄露了，twitter账号上可能有线索：

![](./img-04.webp)

去twitter上搜相关账号，结果发现相关链接404了：

![](./img-05.webp)

![](./img-06.webp)

只能网上找现成的WP上的图片了，里面说这是POP邮箱服务的账号密码：

![](./img-07.webp)

捡回我的AWK命令处理一下数据：

```
cat hash | awk -F: '{print$1}' > pop3username
```

![](./img-08.webp)

本地跑hash速度还是慢了，我还是建议批量跑：

[https://crackstation.net/](https://crackstation.net/)

![](./img-09.webp)

然后爆破，这里有个坑，第一次用的用户名@域名的方式爆破没爆出来，然后把用户名单独提取出来才爆出来

![](./img-10.webp)

然后链接方式就比较多了，wp使用的NC，redis其实也可以使用nc，邮件其实还是图形化好一点，kali我用了thunderbird，windows直接使用foxmail就行了：

![](./img-11.webp)

使用thunderbird需要点开高级设置：

![](./img-12.webp)

得到ssh密码：S1ck3nBluff+secureshell

根据收件人信息再次爆破：

![](./img-13.webp)

## 提权

常规手动查的差不多，没有发现明显的提权点，然后上脚本查找，发现可疑的执行脚本：

![](./img-14.webp)

![](./img-15.webp)

发现和登录信息一样：

![](./img-16.webp)

写反弹shell，重新登录：

![](./img-17.webp)