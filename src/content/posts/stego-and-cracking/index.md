---
title: "隐藏信息获取&破解"
published: 2024-10-11T14:50:00.000+00:00
description: "secret 规则编写： https://hashcat.net/wiki/doku.php?id=rule based attack keepass2可读取 编号查询： 破解NTLM： john生成的hash的hashcat的信息处理： "
category: "OSCP笔记"
tags: ["隐写", "密码破解"]
draft: false
lang: zh_CN
---
secret

### 图片信息查看：

```
exiftool 查看图片基本信息 
命令：exiftool main.gif 

steghide是一个图片或者音频文件的隐写工具 
命令： 
查看图片信息：steghide info xxx.jpg 
提取文件：steghide extract -sf xxx 
如果遇到加密的，可以使用stegseek进行爆破，命令如下： 
stegseek xx.jpg 字典路径 -xf 保存目录
```

### 二进制文件

```
file命令可以查看文件类型

xxd 是一个16进制dump工具，可用于查看文件的16进制内容：
命令：
xxd -r -ps xxxx 

strings可用于查看文件可读字符串，pacp包也可以用这个查看 
命令：
strings xxx 

binwalk查看文件是否有捆绑 
命令：
binwalk xxx
```

### 破解压缩包密码：

```
7z2john backup.7z > hash3 
john -wordlist=/usr/share/wordlists/rockyou.txt hash3

zip2john backup.zip > hashes 
john --wordlist=/usr/share/wordlists/rockyou.txt hashes

zip：

sudo hashcat -m 13600 hashes /usr/share/wordlists/rockyou.txt -r /usr/share/hashcat/rules/best64.rule --force
13600
```

### .swp:

```
vi/vim -r 
```


### 破解hash

```
判断hash类型：
hashid 
hash-identifier

md5:
hashcat -a 0 -m 0 hash /usr/share/wordlists/rockyou.txt

其他类型的hash查询：
https://hashcat.net/wiki/doku.php?id=example_hashes

无线密码：
aircrack-ng -w /usr/share/wordlists xx.cap


shadow密码：
john shadow --format=crypt --wordlist=/usr/share/xxx

hashcat:
https://blog.csdn.net/m0_43406494/article/details/116736263

修改shadow的文件，包括前面的名字，和后面的很多::的内容

hashcat -m 1800 shadow /usr/share/wordlists/rockyou.txt -r /usr/share/hashcat/rules/best64.rule --force

查看爆破成功的密码：
hashcat -a 0 -m 0 hash /usr/share/wordlists/rockyou.txt -r /usr/share/hashcat/rules/best64.rule --force --show
```

### 密码生成

```
Crunch工具的使用方法：
https://blog.csdn.net/qq_63844103/article/details/127979575
```

### NTLM HASH获取

```
获取备份：
reg save HKLM\sam sam.bak
reg save HKLM\system system.bak

或者：
C:\WIndows\System32\config\SAM
C:\Windows\System32\config\SYSTEM

读取sam的hash:
samdump2 SYSTEM SAM

john破解nt hash
将上一步提取的hash保存为文件：
john --wordlist=/user/xxx hash.txt --format=nt
```

### 证书提取

```
提取私钥
openssl pkcs12 -in legacyy_dev_auth.pfx -nocerts -out key.pem -nodes
提取公钥
openssl pkcs12 -in legacyy_dev_auth.pfx -nokeys -out cert.pem

直接申请TGT：
gettgtpkinit.py

https://wadcoms.github.io/wadcoms/PKINIT-gettgtpkinit/

得提前配置kinit
```


### GPP密码解密

```
自动：
https://github.com/PowerShellMafia/PowerSploit/blob/master/Exfiltration/Get-GPPPassword.ps1


手动：
gpp-decrypt edBSHOwhZLTjt/QS9FeIcJ83mjWA98gw9guKOhJOdcqh+ZGMeXOsQbCpZ3xUjTLfCuNH8pG5aSVYdYw/NglVmQ
```

### VNC解密

```
echo -n 加密密码，去掉： | xxd -r -p | openssl enc -des-cbc --nopad --nosalt -K e84ad660c4721ae0 -iv 0000000000000000 -d | hexdump -Cv
```

### 提取宏文件

```
提取文件：
unzip Currency\ Volume\ Report.xlsm
宏文件通常为.bin结尾的哪个，使用strings读取即可

```

### dump内存读取

```
pip3 install pypykatz  
pypykatz lsa minidump lsass.DMP
```

### ntds.dit密码获取

```
这个文件无法直接获取，正常情况下需要管理员权限，但是特殊情况下可以获取，比如BACKUP OPERATORS组用户：
参考：
https://gist.github.com/manesec/9e0e8000446b966d0f0ef74000829801

这个文件需要配合system.hive文件进行破解，获取方法：
reg save HKLM\SYSTEM C:\system.hive


破解：
python3 secretsdump.py -ntds ~/Desktop/ntds.dit -system ~/Desktop/system.hiv LOCAL
```

### 16进制转换成字符串：
```
echo -n '6d2424716c5f53405f504073735730726421' | xxd -r -p
```

## msg格式文件读取

```
转换格式为eml:
msgconvert *.msg
读取：
xdg-open xx.eml
```

## hashcat 

规则编写：

https://hashcat.net/wiki/doku.php?id=rule_based_attack

```
在字典后面添加1：
echo \$1 > demo.rule

将第一个字母大写，添加1和！然后复制
$1 c $! d

测试：
hashcat -r rule.rule --stdout demo.txt

默认加强规则：
hashcat -m 13400 keepass.hash /usr/share/wordlists/rockyou.txt -r /usr/share/hashcat/rules/best64.rule --force

```

keepass2可读取

编号查询：

```
hashcat --help | grep -i "PBKDF2-HMAC-SHA1"

在线的
https://hashcat.net/wiki/doku.php?id=example_hashes

如果要爆破john的密码，删除第一个标识
```

破解NTLM：

```
hashcat -m 1000 hash /usr/share/wordlists/rockyou.txt -r /usr/share/hashcat/rules/best64.rule --force

```

john生成的hash的hashcat的信息处理：

前面删除了sitebackup3.zip/joomla/web.config.txt:
后面删除了:joomla/web.config.txt:sitebackup3.zip:sitebackup3.zip
也就是第一个冒号之前的，和第二个冒号之后的都不要

```
$zip2$*0*1*0*d3da047a75793317*edb3*34e*d7408d919e51ac40345a8a26d9770cf7587d4350d97d2e18536437ba2959674f04095325cb5ece9e44f3e0dc8677267181501db5088f4592eab769db53cad6767f4da474d1452231ba445ea848fc393cec5e0033322abce883785215a0dde2de71887a2acf2b690f6603f7e8a3ee9f70e2c10048e8f2706ff413c9ea9c3e8b809fd8e29044a5a0ba07035811023bf0a0a56c6ae60c314292035edb4eb0aeac0f1869fa6b7b115573e01efa597a01605cb43522a0b50a68973780a1ad4bfd964ba31088737b0823d4ba33f0f16ad799b8579fd1b1b7326d10816aa9fe030c8e97f4fc3fd2cc30d5cfbff15638cd254d3b28dba99d89d46e0178246fae980decc41137ab1767d75b45f09a3fdd02edb175283a34a8d4439f0abbdcf411efb41ad797d9515beaafb8549d5ab0fb81172967d507b82f5db8d271222696fd703871f74cf7744194e4ffa744e4436471dece563cb2f2e5a16b1a2ae66e004d890ea0b060e551c5372f53ca6c6fd94f0af009e475137bf1a17730ffa8939bf2f7fb30c9bbdaecb00d188f3080426155e08f56e11d42c3db9b4877df51f30c0f8c4b67c245f8bf880093ada71c0a00034f98b09424e2f9181d48dabde0916081a3e9b4640eea7381365321925f9ac5ac793c0eafa5dfeff42bf0c648b8aef353ef7b24ea507282cf1190640817571e56f425ae52ca51a19eba89c1e45219bd7e71b3ea319d99886ad1682850fa3433db526de39c1bb217745fc1d38b261f6743341e8b0dbc12acf42fbf48411d31ece1555b9e6bb65ec5ff06ef75b781f537a62b19e5a607bc58809f15437c138bf17d3906a5b6fbdfc34d0f42ecba74199d3194893af9fa559b3266356ea21f50559c7e59adc8126d82954d5b748a95267e666516787e0218bdcca1b28699b4574f3e50748bac9ba19afc9c7f20c5b17bde8226441cd12107f6e0b62c8a250b80689ce500c599a482abcca70d07d8a16a0c7fcb18f9ee8bc53751cb231c1ba9353cb761c73ec876f2b685ca1a754de1e99f9064775d1232e11f7fd3a7450c44777b4bb3b3adc3adc57e90d9310a6f455001ea26c4b96f8a5dc7e5ac8d463b931b86ed1f24852c6c1fa2b0432c501c05841a393156c0672e414c12644c408d6fb0ff822de964712ee8c7636360f77e0f5eda4060848ed55f5047241b79528ce286fd4fce1a*937f3ebe53da3f7d775a*$/zip2$
```

## john

```
john使用规则：

需要添加规则到配置文件：
示例，创建一个文件：
[List.Rules:sshRules]
c $1 $3 $7 $!
c $1 $3 $7 $@
c $1 $3 $7 $#

追加配置文件：
sudo sh -c 'cat /home/kali/passwordattacks/ssh.rule >> /etc/john/john.conf'

调用：
john --wordlist=ssh.passwords --rules=sshRules ssh.hash
```

## 安卓逆向

```
docker pull opensecurity/mobile-security-framework-mobsf:latest
docker run -it --rm -p 8000:8000 opensecurity/mobile-security-framework-mobsf:latest
```