---
title: "VulnHub · billu b0x"
published: 2024-10-11T13:54:00.000+00:00
description: "首先有个坑，burp改POST不行，必须得浏览器才能触发文件下载： 这里可以知道web目录： 下载登录主页的源码： 审计： 我打眼一看是过滤了单引号’ 然后我就尝试了对单引号进行绕过，16进制、base64、两次URL编码都以失败告终，然后"
category: "VulnHub"
tags: ["Linux", "Web漏洞", "Bypass"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

## getshell

#### 方法一、代码审计

首先有个坑，burp改POST不行，必须得浏览器才能触发文件下载：

这里可以知道web目录：

![](./img-03.webp)

下载登录主页的源码：

![](./img-04.webp)

审计：

![](./img-05.webp)

我打眼一看是过滤了单引号’     然后我就尝试了对单引号进行绕过，16进制、base64、两次URL编码都以失败告终，然后这里的判断逻辑是，sql语句查询出来有内容即可。

最后无奈看了WP

payload是：

password: \

username: or 1=1 #

带入到代码里面其实是这样的：

```
$run='select * from auth where  pass=\''.$pass.'\' and uname=\''.$uname.'\'';
带入后：
select * from auth where pass='\' and uname='or 1=1
```

这里要注意，将sql语句和php分开来理解，要不然会比较麻烦，但是不好理解的是，讲道理这里直接让password=or 1=1 #\就可以实现了啊。后面借着phpmyadmin试了一下，可以清楚的看到闭合结果：

![](./img-06.webp)

这样就非常好理解了因为这样的闭合方式，'' and uname='成为了password的查询方式，后面没有查询username，而是直接or 1=1，也就是说必须由password传递转义符\，必须由username传递注释符号#

然后回到登录后的页面，看起来是有文件上传的，但是直接上传被拦截了，好吧，再次代码审计：

![](./img-07.webp)

判断文件的代码，白名单，基本无法绕过：

![](./img-08.webp)

然后又去看了一下PW，好好好，确实没发现这个地方可能有文件包含，因为数据包中并没有文件后缀，看起来像是传递参数，但是看了一下代码，是文件包含：

![](./img-09.webp)

图片马getsgell：

![](./img-10.webp)

#### 方法二

开局扫描的时候，没有扫出来phpmy，两个方法解决，1是使用dirb的big.txt，二是使用dirsearch的默认参数即可

![](./img-11.webp)

然后在文件包含时，会发现两个php文件，将他们也下载下来：

![](./img-12.webp)

就可以发现数据库账号密码

![](./img-13.webp)

然后就可以登录phpmyadmin了，直接提权是没有权限的，所以就直接看账号密码吧

![](./img-14.webp)

## 提权

##### 方法一、

同样有GCC，内核提权吧：

![](./img-15.webp)

##### 方法二

当然，该方法理论上在web渗透的时候就可以文件包含来getroot权限，路径为/var/www/phpmy/config.inc.php：

![](./img-16.webp)

![](./img-17.webp)

![](./img-18.webp)

## 总结

这台靶机是目前我比较喜欢的一台靶机，思路各种各样，打法也千奇百怪，非常锻炼思维。