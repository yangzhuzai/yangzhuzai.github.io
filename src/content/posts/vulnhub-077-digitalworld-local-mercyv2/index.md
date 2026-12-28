---
title: "VulnHub · Digitalworld.local(Mercyv2)"
published: 2024-10-11T12:59:00.000+00:00
description: "SMBA没有东西，那么就是HTTP 8080了： 解密出来： It's annoying, but we repeat this over and over again: cyber hygiene is extremely importa"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

## 渗透测试

SMBA没有东西，那么就是HTTP 8080了：

![](./img-03.webp)

![](./img-04.webp)

解密出来：

It's annoying, but we repeat this over and over again: cyber hygiene is extremely important. Please stop setting silly passwords that will get cracked with any decent password list.

Once, we found the password "password", quite literally sticking on a post-it in front of an employee's desk! As silly as it may be, the employee pleaded for mercy when we threatened to fire her.

No fluffy bunnies for those who set insecure passwords and endanger the enterprise.

这里说有默认密码：

![](./img-05.webp)

这里有几个思路，一个是smb，一个tomcat的弱密码，tomcat简单试了一下，password是不行的，那就是smb了，用enum4linux扫描一下：

![](./img-06.webp)

![](./img-07.webp)

登录成功：

![](./img-08.webp)

看目录，应该是家目录了，但是没有开ssh，只能寻找其他路子：

发现隐藏目录：

![](./img-09.webp)

可以开启HTTP和SSH：

![](./img-10.webp)

![](./img-11.webp)

把ssh和80开启来：

![](./img-12.webp)

![](./img-13.webp)

![](./img-14.webp)

记录一下，指定用户名的smb挂载：

```
sudo mount -t cifs -o username="qiu",password="password" //192.168.5.103/qiu  smb
```

当前目录没有写入ssh的权限，可能要看看80了：

![](./img-15.webp)

![](./img-16.webp)

![](./img-17.webp)

搜索漏洞：

![](./img-18.webp)

![](./img-19.webp)

![](./img-20.webp)

文件读取，那么剩下的路就是读取有用信息了，我这里有几个想法：1、读取smb扫出来的另外一个用户的key；2、读取数据库密码；3、读取tomcat的密码。

第一个尝试，失败了，第二个不知道路径，第三个读取成功：

"thisisasuperduperlonguser" password="heartbreakisinevitable"

"fluffy" password="freakishfluffybunny"

![](./img-21.webp)

后面就是部署war包getshell了：

msfvenom生成shell的大全：

[https://blog.csdn.net/Sagittarius32/article/details/125779426](https://blog.csdn.net/Sagittarius32/article/details/125779426)

![](./img-22.webp)

打包jsp文件：

```
jar -cvf  webshell.war shell.jsp
```

kali的原生环境java可能有些问题：

![](./img-23.webp)

![](./img-24.webp)

![](./img-25.webp)

## 提权

经过测试，qiu和fluffy都是可以登录的吗，但是也都没有sudo权限：

![](./img-26.webp)

发现疑似提示：

![](./img-27.webp)

发现有趣的东西了：

这个地方的这个内容，其实和我们在web目录中的内容一致：

![](./img-28.webp)

![](./img-29.webp)

所以有理由猜测，这个脚本是控制这个内容输出的，把这个内容添加反弹shel脚本：

![](./img-30.webp)

![](./img-31.webp)