---
title: "VulnHub · Me and My Girlfriend 1"
published: 2024-10-11T14:07:00.000+00:00
description: "打开页面会提示只允许本地登录，通过插件添加x-forwarded-for字段即可： 注册账号登录，发现越权，获得账号密码，可能存在sql注入？后面跑了一下，看样子是没有： Eweuh Tandingan eweuhtandingan sku"
category: "VulnHub"
tags: ["Linux", "Web漏洞"]
draft: false
lang: zh_CN
---
## 端口扫描

![](./img-01.webp)

![](./img-02.webp)

## 目录扫描

![](./img-03.webp)

## WEB渗透

打开页面会提示只允许本地登录，通过插件添加x-forwarded-for字段即可：

![](./img-04.webp)

注册账号登录，发现越权，获得账号密码，可能存在sql注入？后面跑了一下，看样子是没有：

Eweuh Tandingan

eweuhtandingan

skuyatuh

![](./img-05.webp)

用burp把所有的用户名提取出来：

两个问题：1是kali自带的burp为社区版，不支持导出，2是脚本有点垃圾，需要手动删除一点儿垃圾

```
import os

def extract_name(file_path):
    with open(file_path, 'r') as file:
        content = file.read()
        start_index = content.find('id="password" value="')
        if start_index != -1:
            start_index += len('id="password" value="')
            end_index = content.find('"', start_index)
            if end_index != -1:
                return content[start_index:end_index]
    return None

def process_files(folder_path):
    output_file = 'password.txt'
    with open(output_file, 'w') as file:
        for root, dirs, files in os.walk(folder_path):
            for file_name in files:
                file_path = os.path.join(root, file_name)
                name = extract_name(file_path)
                if name is not None:
                    file.write(name + '\n')

folder_path = './'
process_files(folder_path)

```

成功获得账户密码：

User: alice Password: 4lic3

![](./img-06.webp)

## 提权

![](./img-07.webp)

已经比较熟练了，开局就是sudo php：

是个哑shell，我还以为没成功呢：

![](./img-08.webp)

找一下userflag:

![](./img-09.webp)

![](./img-10.webp)