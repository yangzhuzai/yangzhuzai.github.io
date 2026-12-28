---
title: "VulnHub · FristiLeaks1.3"
published: 2024-10-11T12:56:00.000+00:00
description: "看描述，要改mac地址： 邪门儿，意思是说，这个页面的drink fristi的意思是，让我们看这个目录： 把上面的base64替换掉，然后浏览器访问，搞出来是这个样子： keKkeKKeKKeKkEkkEk admin不对： 但是eeze"
category: "VulnHub"
tags: ["Linux", "Web漏洞", "Bypass"]
draft: false
lang: zh_CN
---
看描述，要改mac地址：

![](./img-01.webp)

![](./img-02.webp)

## 渗透

邪门儿，意思是说，这个页面的drink fristi的意思是，让我们看这个目录：

![](./img-03.webp)

![](./img-04.webp)

把上面的base64替换掉，然后浏览器访问，搞出来是这个样子：

keKkeKKeKKeKkEkkEk

![](./img-05.webp)

admin不对：

![](./img-06.webp)

但是eezeepz可以：

![](./img-07.webp)

随后是文件上传，能上传shell,jpg但是没有文件包含：

![](./img-08.webp)

呐应该是可以绕过，比较老生常谈的apache 解析漏洞：

![](./img-09.webp)

![](./img-10.webp)

## 提权

在eezeepz的家目录下面发现了这样一句话：

![](./img-11.webp)

计划任务：

![](./img-12.webp)

然后，这里可以知道提示的原因是啥了：

![](./img-13.webp)

然后仔细看了一下，这些个命令，看看有啥能用的，其实我是想要创造一个属于admin用户的suid文件，然后提权的，但是试了半天没成功，看看网上的思路，是把admin用户的目录给777了：

然后看了一下：

这里面没有那么多命令，比图touch等，但是echo 和chmod有：

![](./img-14.webp)

改一下脚本内容：

需要先用admin用户创建一个所有人可读可写的cxk文件：

![](./img-15.webp)

用当前用户修改cxk的内容为bash:

![](./img-16.webp)

重新写一个u+s权限即可：

![](./img-17.webp)

![](./img-18.webp)

切换成admin了：

![](./img-19.webp)

damin目录下：

![](./img-20.webp)

看样子是需要解密这串密文，还是比较好理解的，先是base64，然后rot13，想办法解开即可，这代码不难，只需要把en改成de即可：

![](./img-21.webp)

![](./img-22.webp)

![](./img-23.webp)

sudo -l:

![](./img-24.webp)

这里尝试后，就知道，作者这里在提示了：

![](./img-25.webp)

![](./img-26.webp)

![](./img-27.webp)