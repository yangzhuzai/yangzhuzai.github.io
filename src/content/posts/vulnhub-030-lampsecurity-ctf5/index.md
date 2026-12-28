---
title: "VulnHub · LampSecurity CTF5"
published: 2024-10-11T13:46:00.000+00:00
description: "smb\\mysql渗透无果，看来突破口还是在80端口上： 很难受，大致逛了一圈后，基本思路是OK的，看到了NanoCMS的RCE，但是需要认证，然后是SquirrelMail的历史漏洞，那个版本的打完了，没有能用的，后面想办法获取凭证无果，"
category: "VulnHub"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

## 渗透

smb\mysql渗透无果，看来突破口还是在80端口上：

![](./img-03.webp)

很难受，大致逛了一圈后，基本思路是OK的，看到了NanoCMS的RCE，但是需要认证，然后是SquirrelMail的历史漏洞，那个版本的打完了，没有能用的，后面想办法获取凭证无果，无奈看WP，只能说，棋差一招：

![](./img-04.webp)

[https://packetstormsecurity.com/files/76642/Security-Evaluation-Of-NanoCMS.html](https://packetstormsecurity.com/files/76642/Security-Evaluation-Of-NanoCMS.html)

其中有信息提到，NanoCMS存在信息泄露：

![](./img-05.webp)

![](./img-06.webp)

![](./img-07.webp)

到最后也没用上脚本：

添加一个页面：

![](./img-08.webp)

然后访问即可：

![](./img-09.webp)

## 提权：

提权使用常规思维又是卡了很久，但是卡住的时候往往答案很简单，信息检索就行，使用linpeas.sh并没有帮我提取出来需要的内容，只能手动查找：

查找pass关键词i文件：

```
grep -R -i pass /home/* 2>/dev/null
```

![](./img-10.webp)

![](./img-11.webp)

没有flag

## 总结

感觉是有点体力活儿的意思，不太好搞