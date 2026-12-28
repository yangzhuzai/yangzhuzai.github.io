---
title: "VulnHub · HA Narak"
published: 2024-10-11T14:13:00.000+00:00
description: "这里遇到一个问题，我下意识的认为靶机403没有价值所以没去看，导致错过入口 这里有几个疑问，burp抓包如下： 看数据包内可能是MD5的加密方式，但是，没发现MD5的加密数据 同时使用wireshark抓包，如下，均未发现MD5密码的痕迹，"
category: "VulnHub"
tags: ["Linux", "Web漏洞"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

## 目录扫描

这里遇到一个问题，我下意识的认为靶机403没有价值所以没去看，导致错过入口

![](./img-02.webp)

### 字典收集

```
cewl 192.168.154.131 -w 1.txt
```

![](./img-03.webp)

#### hydry 爆破

```
hydra -L 1.txt -P 1.txt 192.168.154.131 http-get /webdav
```

![](./img-04.webp)

这里有几个疑问，burp抓包如下：

看数据包内可能是MD5的加密方式，但是，没发现MD5的加密数据

![](./img-05.webp)

同时使用wireshark抓包，如下，均未发现MD5密码的痕迹，前端又不让抓JS，有点疑惑hydry是怎么做到的

![](./img-06.webp)

通过查阅资料发现HTTP协议身份认证的相关知识，

上面的例子属于DIGEST 认证(摘要认证），客户端请求时会采用质询码计算生成响应码。最后将响应码返回给接收方进行认证的方式，所以不会存在bas64编码的明文密码。

## webdav利用


涉及一些新的内容：

WebDAV服务漏洞利用工具DAVTest，大致看了一下，可以知道html\php文件上传执行成功：

![](./img-07.webp)

上传PHP反弹shell脚本：

![](./img-08.webp)

## 提权

inferno的user.txt

![](./img-09.webp)

提权这里遇到的问题挺多的，进行一下记录：

首先常规的sudo以及SUID均无法提权，所以遇到阻塞，随后，翻查敏感信息，发现了以下内容：

主要是TIPS.txt和creds.txt，creds.txt为base64加密内容，解密出来为web爆破的密码，尝试过登录，但是没有成功：

![](./img-10.webp)

后续又上传了自动化工具，进行提权，但是都失败了：

![](./img-11.webp)

随后只能看WP了：

发现问题，信息收集不够全面，没发现/mnt目录下的hell.sh，同时没见过BF编码：

![](./img-12.webp)

[https://www.splitbrain.org/services/ook](https://www.splitbrain.org/services/ook)

![](./img-13.webp)

通过密码去尝试登录可登录的账户名：

![](./img-14.webp)

修改文件达到提权:

命令为：

```
cd /etc/update-motd.d/
echo "echo 'root:d1no' | sudo chpasswd" >> 00-header
```

![](./img-15.webp)

坑点为必须退出后，使用ssh登录，否则没有触发更新，不能提权成功：

![](./img-16.webp)

## 总结

补足以下知识点：

#### 1、http摘要认证

#### 2、WEBdav利用

#### 3、Brainfuck**编码**

#### 4、00-header 文件提权