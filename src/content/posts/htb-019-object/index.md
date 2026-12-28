---
title: "HTB · object"
published: 2024-10-11T14:29:00.000+00:00
description: "2个http，一个winrm： 80，改一下hosts: 发现Jenkins，但是没有密码： 注册一个就好： 记录一下，这里利用较为复杂： 选第一个就行，Freestyle 最后就可以发现cxk2创建好了： 获取一个token: 添加一个项"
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

2个http，一个winrm：

80，改一下hosts:

![](./img-04.webp)

发现Jenkins，但是没有密码：

![](./img-05.webp)

注册一个就好：

记录一下，这里利用较为复杂：

![](./img-06.webp)

选第一个就行，Freestyle

![](./img-07.webp)

![](./img-08.webp)

![](./img-09.webp)

![](./img-10.webp)

最后就可以发现cxk2创建好了：

![](./img-11.webp)

获取一个token:

![](./img-12.webp)

添加一个项目：

curl [http://cxk:111925c1dec8a58ad68b891d2c47ce010d@object.htb:8080/job/cxk2/build?token=cxk](http://cxk:111925c1dec8a58ad68b891d2c47ce010d@object.htb:8080/job/cxk2/build?token=cxk)

![](./img-13.webp)

然后点进去就可以看到输出了：

![](./img-14.webp)

接下里就是命令执行：

失败了，好像是说网络错误：

![](./img-15.webp)

这里涉及知识盲区：

jenkins的用户信息存放位置：

c:\Users\oliver\Appdata\local\jenkins\.jenkins\users

然后可以看到admin用户的文件夹：

![](./img-16.webp)

读取里面的config.xml文件：

就可以看到加密的密码：

![](./img-17.webp)

详情可以参见：

[https://github.com/hoto/jenkins-credentials-decryptor](https://github.com/hoto/jenkins-credentials-decryptor)

上面那个文件，其实是

![](./img-18.webp)

master.key:

f673fdb0c4fcc339070435bdbe1a039d83a597bf21eafbb7f9b35b50fce006e564cff456553ed73cb1fa568b68b310addc576f1637a7fe73414a4c6ff10b4e23adc538e9b369a0c6de8fc299dfa2a3904ec73a24aa48550b276be51f9165679595b2cac03cc2044f3c702d677169e2f4d3bd96d8321a2e19e2bf0c76fe31db19

![](./img-19.webp)

hudson.util.Secret是二进制文件，使用base64读取出来：

powershell.exe -c "$c=[convert]::ToBase64String((Get-Content -path 'c:\Users\oliver\Appdata\local\jenkins\.jenkins\secrets\hudson.util.Secret' -Encoding byte));Write-Output $c"

![](./img-20.webp)

gWFQFlTxi+xRdwcz6KgADwG+rsOAg2e3omR3LUopDXUcTQaGCJIswWKIbqgNXAvu2SHL93OiRbnEMeKqYe07PqnX9VWLh77Vtf+Z3jgJ7sa9v3hkJLPMWVUKqWsaMRHOkX30Qfa73XaWhe0ShIGsqROVDA1gS50ToDgNRIEXYRQWSeJY0gZELcUFIrS+r+2LAORHdFzxUeVfXcaalJ3HBhI+Si+pq85MKCcY3uxVpxSgnUrMB5MX4a18UrQ3iug9GHZQN4g6iETVf3u6FBFLSTiyxJ77IVWB1xgep5P66lgfEsqgUL9miuFFBzTsAkzcpBZeiPbwhyrhy/mCWogCddKudAJkHMqEISA3et9RIgA=

最后使用的这个：

[https://raw.githubusercontent.com/gquere/pwn_jenkins/master/offline_decryption/jenkins_offline_decrypt.py](https://raw.githubusercontent.com/gquere/pwn_jenkins/master/offline_decryption/jenkins_offline_decrypt.py)

得到密码：

c1cdfun_d2434

![](./img-21.webp)

用户名是：oliver

![](./img-22.webp)

获取立足点：

![](./img-23.webp)

## 提权

这里脑子卡壳了，以为是防火墙限制了，所以无法上传文件来着，但是实际上可以通过各种方法写入，甚至是winrm可以上传下载文件：

使用bloodhound就可以成功获取路径了：

![](./img-24.webp)

![](./img-25.webp)

登录成功：

![](./img-26.webp)

根据bloodhound的指示，我们可以修改MARIA对象的所有属性：

![](./img-27.webp)

但是根据查找，这个属性对于用户的利用方式，一般是修改登录脚本，以获取那个用户的权限：

这里由于存在防火墙，所以只能我弹我自己了：

![](./img-28.webp)

这里其实已经成功执行脚本，弹回来了：

![](./img-29.webp)

但是核心问题在于这是一个非交互式的命令行，但是我们可以通过写入文件的方式来获取回显：

![](./img-30.webp)

但是根据bloodhound的提示，我们可以使用WriteOwner权限来更改domain admins组的owner，理论上，我们可以直接执ps脚本，达到修改owner为已有用户的情况，但是实际操作发现不知道哪里不对，通过信息收集，在桌面发现一个xls表格：

![](./img-31.webp)

最后发现W3llcr4ft3d_4cls是对的：

![](./img-32.webp)

接下里就按照bloodhound的指示操作即可：

powerview害人不浅：

唯一指定：

[https://github.com/PowerShellMafia/PowerSploit/blob/dev/Recon/PowerView.ps1](https://github.com/PowerShellMafia/PowerSploit/blob/dev/Recon/PowerView.ps1)

![](./img-33.webp)

重新登录即可：

![](./img-34.webp)