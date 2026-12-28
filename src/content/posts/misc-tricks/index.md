---
title: "另类技巧"
published: 2024-10-11T14:47:00.000+00:00
description: "wget 批量下载文件： 批量读取文件创建者信息： 将所有pdf文件转换成txt文件： 查看所有文件的第一行： kali安装wps windows 目录： 根据用户名自动生成字典："
category: "OSCP笔记"
tags: ["技巧"]
draft: false
lang: zh_CN
---
wget 批量下载文件：

```
#!/bin/bash

# 设置起始和结束日期
start_date="2020-01-01"
end_date="2020-01-31"

# 初始化当前日期为起始日期
current_date="$start_date"

# 循环，直到当前日期等于当前系统日期
while [ $current_date != $(end_date) ]; do
    # 构建下载链接
    url="http://10.10.10.248/Documents/$current_date-upload.pdf"
    
    # 输出正在下载的链接
    echo "Downloading $url"
    
    # 使用 wget 下载文件
    wget "$url"
    
    # 递增日期
    current_date=$(date -I -d "$current_date + 1 day")
done


```

批量读取文件创建者信息：

```
exiftool -Creator -csv *pdf | cut -d, -f2 | sort | uniq > userlist
exiftool *.jpg | grep -i Author | cut -d ":" -f 2 | cut -d " " -f 2,3 > authors
```

将所有pdf文件转换成txt文件：

```
for f in *pdf; do pdftotext $f; done
```
查看所有文件的第一行：

```
head -n1 *txt
```


kali安装wps

```
sudo dpkg -i wps.dep
```

windows 目录：


```
C:\windows\temp\
C:\windows\system32\spool\drivers\color\

```

根据用户名自动生成字典：

```
https://github.com/urbanadventurer/username-anarchy

命令如下：会自动生成.或者拼接的大部分字典，但是没有_的
username-anarchy/username-anarchy -i authors >usernames

如果要生成_或者其他自定义格式的吗，参考下面这条命令，其中anna_key便是格式形式：
username-anarchy/username-anarchy -i authors -F "anna_key">usernames
```

