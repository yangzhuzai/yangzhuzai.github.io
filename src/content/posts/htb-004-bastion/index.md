---
title: "HTB · Bastion"
published: 2024-10-11T14:42:00.000+00:00
description: "smb： 挂载到本地： 打开后，慢慢翻查，没有发现什么有效的东西，但是后面看了一下，最重要的是哪个backup文件夹，里面有两个和其他不一样的文件： 借助GPT，我们可以知道是什么东西，其实是个硬盘，是硬盘就可以看： 使用guestmoun"
category: "HTB"
tags: ["Linux"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

![](./img-03.webp)

![](./img-04.webp)

## 获取立足点

smb：

![](./img-05.webp)

挂载到本地：

![](./img-06.webp)

![](./img-07.webp)

打开后，慢慢翻查，没有发现什么有效的东西，但是后面看了一下，最重要的是哪个backup文件夹，里面有两个和其他不一样的文件：

![](./img-08.webp)

借助GPT，我们可以知道是什么东西，其实是个硬盘，是硬盘就可以看：

![](./img-09.webp)

使用guestmount进行挂载：

```
安装：
sudo apt-get install libguestfs-tools


使用
sudo guestfish --rw -a 9b9cfbc3-369e-11e9-a17c-806e6f6e6963.vhd
run
list-filesystems  ****查看要挂载的文件系统
exit
挂载：
sudo guestmount -a 9b9cfbc3-369e-11e9-a17c-806e6f6e6963.vhd -m /dev/sda1 /mnt
```

![](./img-10.webp)

![](./img-11.webp)

sam文件地址：

```
C:\WIndows\System32\config\SAM
```

SYSTEM hives地址：

```
 C:\Windows\System32\config\SYSTEM
```

把这两个文件拷贝出来：

![](./img-12.webp)

samdump2 读取hash:

![](./img-13.webp)

john破解ntml hash:

bureaulampje     (L4mpje)

![](./img-14.webp)

ssh登录：

![](./img-15.webp)

## 提权

![](./img-16.webp)

systeminfo看不到东西，查看软件目录：

![](./img-17.webp)

搜索信息：

![](./img-18.webp)

大概看一下信息：

可以知道我们可以获取到密码：

![](./img-19.webp)

访问里面写的脚本网站：

![](./img-20.webp)

利用之前的smb传输进去，http和scp传输失败了：

![](./img-21.webp)

在使用脚本之前，需要先把服务开启来，否则识别不了：

运行一下：

![](./img-22.webp)

失败了，不过无所谓，这个工具只是一个提取工具，手动看就行：

![](./img-23.webp)

打开%appdata%/mRemoteNg/路径：

![](./img-24.webp)

可以发现加密密码：

![](./img-25.webp)

使用刚刚哪个工具破解：

得到密码：thXLHM96BeKL0ER2

![](./img-26.webp)

ssh登录成功：

![](./img-27.webp)

![](./img-28.webp)