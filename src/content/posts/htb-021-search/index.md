---
title: "HTB · Search"
published: 2024-10-11T14:27:00.000+00:00
description: "值得关注的服务:http、LDAP、smb： 先看smb: 接着看ldap： 剩下的就只有http了，重点关注：用户名与密码，漏洞 about us是重灾区： 暂且这样吧： 用户名枚举： 枚举失败了： 但是dirsearch发现了东西： 但"
category: "HTB"
tags: ["Windows", "域渗透"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

![](./img-04.webp)

## 获取立足点

值得关注的服务:http、LDAP、smb：

先看smb:

![](./img-05.webp)

接着看ldap：

![](./img-06.webp)

剩下的就只有http了，重点关注：用户名与密码，漏洞

about us是重灾区：

![](./img-07.webp)

![](./img-08.webp)

暂且这样吧：

![](./img-09.webp)

用户名枚举：

枚举失败了：

![](./img-10.webp)

但是dirsearch发现了东西：

![](./img-11.webp)

![](./img-12.webp)

但是好像没什么用：

![](./img-13.webp)

峰回路转：

cewl收集的字典发现信息：

![](./img-14.webp)

有了用户名，尝试AS-REP Roasting：

失败了

![](./img-15.webp)

只能尝试密码爆破了：

但是获取策略失败了，也只能试试了：

![](./img-16.webp)

密码爆破失败：

![](./img-17.webp)

服了，很好，手写体的英语，里面说了密码和用户名：

发送密码给Hope sharp

IsolationIsKey?

哦，这对我的视力和英语都是一个挑战：

![](./img-18.webp)

很好，名字的组合也是一个问题：

![](./img-19.webp)

## 提权

机器没有开明显的远程登录端口，如果要登录，那么只能获取管理权限，目前只能围绕着域渗透的思路来进行，先上bloodhound：

看来主要是集中在这条路线上了：

![](./img-20.webp)

目前的身份较为边缘，看来得想办法获取到其他用户身份:

![](./img-21.webp)

kerberoasting:

发现一个

![](./img-22.webp)

破解：

账号：web_svc

密码：@3ONEmillionbaby

![](./img-23.webp)

但是发现这个账户也没有什么特殊的，根据用户名猜测这是web服务的账户：

返回去看smb:

两个账户的权限是一样的：

![](./img-24.webp)

发现一些有趣的东西：

![](./img-25.webp)

用户名：

![](./img-26.webp)

做成字典：

使用@3ONEmillionbaby这个密码，再次爆破一个用户名：

![](./img-27.webp)

这个用户好像也没法直接打域控，但是发现有趣的东西了：

helpdesk是之前smb没有权限访问的目录：

![](./img-28.webp)

![](./img-29.webp)

但是该目录没有任何东西：

![](./img-30.webp)

只能继续信息收集：

发现user.txt

![](./img-31.webp)

但是没权限：

![](./img-32.webp)

那就看自己的，这个用户的组名字和桌面有关，可能真得看自己的桌面呢:

发现信息：

![](./img-33.webp)

好像表格里面的名字和smb里面的有些许不一样：

![](./img-34.webp)

但是没找到有效密码：

![](./img-35.webp)

再仔细观察表格，可以发现列C被隐藏了，但是可以修改左上角的标签查看：

然后点击左上角的复制标签即可，但是只能在表格内复制：

![](./img-36.webp)

做成这种格式：

![](./img-37.webp)

再次爆破：

![](./img-38.webp)

获得Sierra.Frye用户：

接下来就可以按照bloodhound的路子走了：

![](./img-39.webp)

ReadGMSAPassword读取BIR-ADFS-GMSA$的NThash：

![](./img-40.webp)

使用GenericAll权限来进行利用，可以获取到TRISTAN.DAVIES用户的hash:

这里利用方式就比较多了，还可以直接修改密码等：

![](./img-41.webp)

破解失败了：

!!12Honey..*7¡Vamos!

![](./img-42.webp)

使用net user来修改TRISTAN.DAVIES用户的密码了：

使用--pw-nt-hash来进行hash传递：

![](./img-43.webp)

wmiexec登录即可：

![](./img-44.webp)