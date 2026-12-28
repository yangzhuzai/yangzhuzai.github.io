---
title: "VulnHub · DC 7"
published: 2024-10-11T13:51:00.000+00:00
description: "drupal准确版本：8.7.6 作者提示要跳出思维，暂时不要考虑爆破： 好好好，我打死也没想到要这样子跳出思维： 去github上搜索这个用户名： 找到数据库配置文件： 由于没开mysql只能先试试ssh: 这靶机完全翻车了，提权也很离谱"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

## 渗透

drupal准确版本：8.7.6

![](./img-03.webp)

作者提示要跳出思维，暂时不要考虑爆破：

![](./img-04.webp)

好好好，我打死也没想到要这样子跳出思维：

![](./img-05.webp)

去github上搜索这个用户名：

![](./img-06.webp)

找到数据库配置文件：

![](./img-07.webp)

由于没开mysql只能先试试ssh:

![](./img-08.webp)

## 提权

这靶机完全翻车了，提权也很离谱，首先是家目录下面有一个非正常文件，叫mbox，看一下发现计划任务字样：

![](./img-09.webp)

查看文件，大致内容为清空文件夹、备份数据库，打包，修改权限，然后删除，看样子，理论上，我是有机会在计划任务执行期间复制website.sql的：

![](./img-10.webp)

理论上行得通，这又何尝不是一种条件竞争呢，写一个shell脚本试试：

```
#!/bin/bash
for i in {1..10000}
do
cp website.sql ../
sleep 1
done
```

![](./img-11.webp)

成功了：

![](./img-12.webp)

内容太多了，不好看，罢了，我有数据库密码：

![](./img-13.webp)

算了，搞了半天，数据库连不上，其实想看数据库主要也是想看web后台密码。

直接修改sh，是没修改权限的，但是www-data有：

![](./img-14.webp)

然后想去拿个webshell，直接修改php文件，然后我一看web目录又没权限，再次翻车：

![](./img-15.webp)

无奈看wp，修改drupal的密码：

![](./img-16.webp)

然后登录后台去修改php代码，添加php模块，url:[https://ftp.drupal.org/files/projects/php-8.x-1.x-dev.tar.gz](https://ftp.drupal.org/files/projects/php-8.x-1.x-dev.tar.gz)

![](./img-17.webp)

开启：

![](./img-18.webp)

修改代码，保存后自动执行

![](./img-19.webp)

接下来就简单了，去修改backups.sh:

![](./img-20.webp)

提权成功

![](./img-21.webp)