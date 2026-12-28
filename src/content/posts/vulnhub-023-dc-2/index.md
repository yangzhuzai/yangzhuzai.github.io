---
title: "VulnHub · DC-2"
published: 2024-10-11T13:53:00.000+00:00
description: "记得改hosts wpscan --url --enumerate u 发现三个用户 爆破，常规的爆破字典爆不出来： 翻查了一下网站，作者有提示： cewl收集密码： 爆破成功： jerry / adipiscing tom / partu"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

记得改hosts

![](./img-01.webp)

![](./img-02.webp)

## 渗透测试

wpscan --url [http://dc-2/](http://dc-2/) --enumerate u

发现三个用户

![](./img-03.webp)

爆破，常规的爆破字典爆不出来：

![](./img-04.webp)

翻查了一下网站，作者有提示：

![](./img-05.webp)

cewl收集密码：

![](./img-06.webp)

爆破成功：

![](./img-07.webp)

jerry / adipiscing

tom / parturient

登录web成功，但是由于权限不够无法getshell，也是卡了好久，才想起来可以去看看ssh端口：

![](./img-08.webp)

## 提权

这里就有点恶心了，大部分命令不给用：

![](./img-09.webp)

提示说让我们切换到jerry用户，然后命令还是不给用，然后我尝试了vi提权的操作，发现是操作对了的，但是我没发现是命令没找到，我淦：

![](./img-10.webp)

![](./img-11.webp)

这里就是命令无法找到了，而不是受限的环境了：

![](./img-12.webp)

查看环境变量：

![](./img-13.webp)

改变环境变量，理论上这步可以直接输入绝对路径来执行命令，如果你记得所有的命令路径的话：

export PATH=$PATH:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/local/games:/usr/games

![](./img-14.webp)

切换到jerry，sudo提权，有gtfobins没啥好说的：

![](./img-15.webp)