---
title: "VulnHub · Mercury"
published: 2024-10-11T14:12:00.000+00:00
description: "开局就遇到一个问题：靶机无法获取IP地址，通过搜索解决办法记录如下： 重启虚拟机出现VM图标的时候就需要长按shift，然后进入GRUB： 选择第二个Advanced options for Ubuntu: 按e编辑： 修改 vi /etc"
category: "VulnHub"
tags: ["Linux", "Web漏洞"]
draft: false
lang: zh_CN
---
开局就遇到一个问题：靶机无法获取IP地址，通过搜索解决办法记录如下：

重启虚拟机出现VM图标的时候就需要长按shift，然后进入GRUB：

![](./img-01.webp)

选择第二个Advanced options for Ubuntu:

![](./img-02.webp)

按e编辑：

![](./img-03.webp)

修改

![](./img-04.webp)

vi /etc/netplan/00-installer-config.yaml：

![](./img-05.webp)

改成ens33，随后重启即可：

![](./img-06.webp)

## IP&端口扫描

![](./img-07.webp)


## 目录扫描：

![](./img-08.webp)

robots.txt无有效页面，但是，手滑输错，发现以下页面，根据语句意思发现mercuryfacts目录：

![](./img-09.webp)

![](./img-10.webp)

## web渗透

发现提示，可能存在sql注入？

![](./img-11.webp)

SQL注入！：

![](./img-12.webp)

注入发现账号密码：

![](./img-13.webp)

## SSH爆破

账号：webmaster

密码：mercuryisthesizeof0.056Earths

![](./img-14.webp)

## 提权

user_flag.txt

![](./img-15.webp)

sudo -l 没有东西

![](./img-16.webp)

发现一个新的账号密码：

linuxmaster

mercurymeandiameteris4880km

![](./img-17.webp)

可以成功切换：

![](./img-18.webp)

sudo -l :

![](./img-19.webp)

尝试运行命令，根据意思，猜想可能可以通过tail命令来进行提权：

![](./img-20.webp)


命令如下：

这里有个坑点，su -  用户名可能没法用环境变量

```
ln -s /bin/vi tail 创建软连接
export PATH=.:$PATH
sudo --preserve-env=PATH /usr/bin/check..... 
```

![](./img-21.webp)

## 使用CVE-2021-4034进行提权：

![](./img-22.webp)