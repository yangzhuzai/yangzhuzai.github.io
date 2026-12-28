---
title: "HTB · StreamIO"
published: 2024-10-11T14:37:00.000+00:00
description: "从端口开放情况来看，值得关注的端口有：80、389、443、445、3268、5985： 先看445和389，3268等： 那么突破口应该就在80或者443了： 简单看了一下首页，没有东西，目录扫描看看： 有注册和登录： 简单试了一下，好像"
category: "HTB"
tags: ["Windows", "域渗透", "Web漏洞"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

## 获取立足点

从端口开放情况来看，值得关注的端口有：80、389、443、445、3268、5985：

先看445和389，3268等：

![](./img-04.webp)

![](./img-05.webp)

那么突破口应该就在80或者443了：

简单看了一下首页，没有东西，目录扫描看看：

![](./img-06.webp)

有注册和登录：

![](./img-07.webp)

简单试了一下，好像没有万能密码，注册一个看看：

![](./img-08.webp)

但是不让登录：

![](./img-09.webp)

查看证书，发现域名好像不对：

![](./img-10.webp)

访问这个网站：

![](./img-11.webp)

好像也没有东西，再扫一下：

![](./img-12.webp)

发现新内容：

![](./img-13.webp)

疑似sql注入：

输入1‘--+

![](./img-14.webp)

但是好像有拦截：

order by用不了，只能用select  挨个操作：

测了半天，发现是个sqlserver:

![](./img-15.webp)

当前数据库名称为

STREAMIO

![](./img-16.webp)

表名：

![](./img-17.webp)

列名：

![](./img-18.webp)

爆用户：

![](./img-19.webp)

James ,Theodore ,Samantha ,Lauren ,William ,Sabrina ,Robert ,Thane ,Carmon ,Barry ,Oliver ,Michelle ,Gloria ,Victoria ,Alexendra ,Baxter ,Clara ,Barbra ,Lenord ,Austin ,Garfield ,Juliette ,Victor ,Lucifer ,Bruno ,Diablo ,Robin ,Stan ,yoshihide ,admin ,cxk ,cxk ,cxk ,cxk ,cxk ,cxk ,cxk ,cxk ,cxk ,cxk ,aikun

爆密码：

![](./img-20.webp)

现在拿到账户密码了，然后看看这个密码是什么格式：

看样子是md5：

![](./img-21.webp)

从现在拿到的账号密码来看，最简单的方式是直接登录winrm:

但是好像失败了：

![](./img-22.webp)

那么就只能继续回去web看看了：

这里的内容需要爆破，但是这里不追求速度，就直接用burp了：

![](./img-23.webp)

进来后确实没想到这里会有需要fuzz的地方，是这个参数：

![](./img-24.webp)

通过FUZZ可以发现debug这个参数：

![](./img-25.webp)

但是这里我没有怀疑过这个地方的使用方式，（因为写了只有管理员才可用，但是实际上这个用户就可以用了）

应该给一个index.php的参数给他，就可以发现有报错，其实就是文件包含了：

![](./img-26.webp)

那么这里其实是想要读取文件，但是读取失败了，用为协议，然后base64带出来：

![](./img-27.webp)

就会发现这个东西：

数据库的密码：

("Database"=>"STREAMIO", "UID" => "db_admin", "PWD" => 'B1@hx31234567890');

![](./img-28.webp)

但是这个数据库密码有什么用呢，数据库不对外开放，sql注入也不允许切换用户，

可以发现master.php

![](./img-29.webp)

文件包含读取：

发现里面的内容：这里需要简单看一下代码，核心是这句：

eval(file_get_contents($_POST['include']));，使用post传参，会包含include的文件，然后执行里面的内容：

![](./img-30.webp)

上传NC，反弹shell：

![](./img-31.webp)

这里别用start /b会出现bug:

![](./img-32.webp)

然后就是之前的数据库账号密码的用处了：

sqlcmd -S '(local)' -U db_admin -P 'B1@hx31234567890' -Q 'USE STREAMIO_BACKUP; select username,password from users;'

![](./img-33.webp)

再次破解：

![](./img-34.webp)

![](./img-35.webp)

用户不多，挨个看看权限即可：

![](./img-36.webp)

远程登录：

![](./img-37.webp)

## 提权

#### bloodhound

bloodhound的分析结果大致意思为，需要本地提权，除非拿到MARTIN、JDGODD的用户权限：

![](./img-38.webp)

然后是winpeass的分析结果：

![](./img-39.webp)

注意这个firefox：

然后去github上找了一个这个项目：

[https://github.com/AlessandroZ/LaZagne](https://github.com/AlessandroZ/LaZagne)

![](./img-40.webp)

这里拿到了我们的目标用户权限，JDGODD，用这个用户可以根据bloodhound提权到domain admin，注意，上面显示的密码有误，可多尝试几次就可以了：

[+] Password found !!!

URL: [https://slack.streamio.htb](https://slack.streamio.htb)

Login: JDgodd

Password: JDg0dd1s@d0p3cr3@t0r

这个用户没有远程管理权限，可能得域外打

![](./img-41.webp)

先拿到CORE STAFF组权限：

修改所有者：

python owneredit.py -action write -new-owner 'JDgodd' -target 'CORE STAFF' 'STREAMIO.HTB'/'JDgodd':'JDg0dd1s@d0p3cr3@t0r'

![](./img-42.webp)

修改DACL权限，以便于读取密码：

授予JDgodd向CORE STAFF组添加用户的权限：

dacledit.py -action 'write' -rights 'WriteMembers' -principal 'JDgodd' -target-dn 'CN=CORE STAFF,CN=USERS,DC=STREAMIO,DC=HTB' 'STREAMIO.HTB'/'JDgodd':'JDg0dd1s@d0p3cr3@t0r'

![](./img-43.webp)

把自己添加到CORE STAFF组内：

net rpc group addmem "CORE STAFF" "JDgodd" -U "STREAMIO.HTB"/"JDgodd"%"JDg0dd1s@d0p3cr3@t0r" -S "dc.STREAMIO.HTB"

![](./img-44.webp)

再次查看权限：

![](./img-45.webp)

读取密码：

![](./img-46.webp)

登录：

![](./img-47.webp)

## 总结

这台靶机的难点在于获取立足点较为曲折，简单梳理一下：

web：

1、首先是注册用户，添加域名，需要反复查看证书是否变化，域名有两个，第一次卡住，没发现域名变化。

2、使用新域名，再次目录扫描，发现查找页面，sql注入，是个sqlserver手动注入，需要熟悉。

3、由于是通过websql注入获取的账户密码，通过获取到的账户密码，进行web爆破，获取到一个合法用户，这里的手动登录有问题，不会弹出错误，也不清楚是不是系统存在bug，所以遇到这种情况还是尽量使用工具爆破一波再说。

4、登录后没有变化，但是可以进去之前403的admin目录，注意页面功能的？后面的参数可以fuzz，第二次卡住。

5、fuzz发现debug，参数给index.php发现有反应，是个文件包含，需要配合伪协议base64导出，发现数据库账号密码，但是没有连接条件。

6、第三次卡住，需要再次目录扫描admin目录，发现master.php文件，通过文件包含可以读取源码。

7、代码审计，发现include参数可以包含执行php代码，通过debug文件包含+post传参+远程文件包含，成功拿到shell，这里面细节很多，多次导致web访问崩掉，要么重启，要么等很长时间。

提权

8、使用拿到的高权限数据库账密，再次查询sqlserver，发现USE STREAMIO_BACKUP数据库，疑似备份数据库，发现新账户密码。

9、再次破解后，经过尝试，终于获取到域内用户身份，登录winrm。

10、bloodhound成功告诉我们提权路径，但是目前身份欠缺，需要寻找立足点。

11、通过winpeass发现疑似firefox的账号密码信息，通过LaZagne项目，成功读取，但是密码乱序，需要爆破。

12、通过尝试，成功拿到了JDgodd用户身份，该身份是bloodhound提示的可提权身份之一。

13、通过JDgodd的writeowner权限，成功获取了CORE STAFF组的owner，owner拥有writedacl权限。

14、通过向CORE STAFF组添加自己的身份，成功进入该组。

15、CORE STAFF组拥有ldap的密码读取权限，成功读取dc的密码

16、登录dc，administrator