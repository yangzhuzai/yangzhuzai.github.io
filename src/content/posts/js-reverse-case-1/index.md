---
title: "JS逆向实战案例一"
published: 2025-01-10T15:06:59+08:00
description: "实战中遇到的一个案例的分析，真实环境，厚马处理。 这个站的环境比较复杂，当年测试的时候也是花了一些功夫，首先不确定是burp哪里的问题，可能是指纹，或者是更底层导致的，即使使用了Awesome-TLS插件也无法正常访问，会出现以下报错： 随"
category: "JS逆向"
tags: ["JS逆向", "实战案例"]
draft: false
lang: zh_CN
---
## 前言

实战中遇到的一个案例的分析，真实环境，厚马处理。

## Yakit+动态RSA+动态AES

这个站的环境比较复杂，当年测试的时候也是花了一些功夫，首先不确定是burp哪里的问题，可能是指纹，或者是更底层导致的，即使使用了Awesome-TLS插件也无法正常访问，会出现以下报错：

![](./img-01.webp)

随后尝试使用yakit进行抓包，发现是ok的，于是就尝试使用yakit进行渗透，yakit上没有autodecoder，但是可以使用热加载技术来实现，首先还是先搞清楚是使用的什么加密：

首先是正常访问，抓包情况如下，第二个数据包是这样的，最开始的时候并不知道什么作用，后面经过一段时间的尝试后，才知道是什么东西，这里可以先不管：

![](./img-02.webp)

先前正常访问了一次，这里返回去查看v_jstools的相关情况，在明文处发现了解密函数的内容：

![](./img-03.webp)

定位函数触发位置，其实比较清晰的知道使用的是AES算法，模式为ECB，不需要IV：

![](./img-04.webp)

打上断点，随便请求一个功能点，即可获得响应解密密钥Yn7OPMq3J52Hvoyh：

![](./img-05.webp)

就当我以为就这么结束的时候，发现这个密钥解不开请求的加密内容，难道请求的密钥和响应解密密钥不一样？于是找到了加密的函数，再次上断点查看，果然不一样，密钥为9ypTbpBcWA54LHBn：

![](./img-06.webp)

解密验证，基本上就得到了成功的验证，到这一步我都没觉得有什么问题，注意一下数据包中带有key参数，我之前认为是使用rsa公钥加密了的aes密钥，在我们知道aes密钥的情况下没有用，但是随后发生的事情直接打了我的脸：

![](./img-07.webp)

过了一会儿后，我尝试对服务器返回的内容进行解密，发现解密失败了，aes的密钥进行了变动，那么这里就出问题了，明明是几秒内的包，为什么密钥就进行了变动，而且客户端还能正常解密，这让我必须把目光放在这个key参数上了，重新抓一组干净的报文，我们来看看问题在哪儿：

在这组数据包中，看起来存在加密的只有两个包，一个是上文提到过的serverKey，另外一个就是我们的登录包了，那么仔细查看后，我们可以发现，serverKey的报文只发送了key，没有data数据，而serverKey是存在data数据的，这里先没想明白，继续往下看：

![](./img-08.webp)

我们重放这个登录包，这里的secret来自serverKey响应中的key参数，直接带过来了：

这是serverKey的数据包：

![](./img-09.webp)

重放后发现响应的key和data都不一样了，aes密钥如果固定的话，这里的数据应该不会变动才对，那么这样的话，基本可以确定，key和data应该是一组的，key应该就是data的密钥，不过需要进行解密，这件事其实不难，我们接着断点：

![](./img-10.webp)

借助v_jstools，我们直接定位到密文出现的最后位置：

![](./img-11.webp)

然后挨个步过，最后定位到了一个函数附近：

这段代码很好看懂，第一个解密了key，获得了data的密钥，第二个就是解密data:

![](./img-12.webp)

呐我们要需要key的密钥是多少，控制台输出一下即可：

![](./img-13.webp)

我们再看一下加密方式是什么，rsa：

![](./img-14.webp)

验证一下，确实可以解密成功，那么现在有个问题存在了，rsa的解密密钥是否会进行变动呢，如果不会变动，我们的逆向到此其实就可以结束了：

![](./img-15.webp)

运气不错，发现rsa的解密密钥是不会变动的，可以长期使用，而请求报文中也存在同样的key，使用同样的方法获取到加密方法即可：

这里有个意外发现，这个rsa的公钥来自serverKey的响应内容：

![](./img-16.webp)

那么结合目前获得的信息，大概可以还原整体逻辑：

1、首先是serverKey请求：当前客户端会随机生成一对公私钥，发送给服务器公钥，服务器返回一个公钥，目测也是随机生成的，还有一个key参数，在后续的请求中，客户端会带有这个dd44f119-139d-44f0-83d1-2368177c8b7e，猜测是用来约定密钥参数的：

![](./img-17.webp)

2、后续请求，带有secret: dd44f119-139d-44f0-83d1-2368177c8b7e，data是发送的数据，使用了aes进行加密，密钥是也是随机生成的，使用第一步中服务器返回的rsa公钥进行加密。

![](./img-18.webp)

3、同理，服务器返回的内容，使用了先前约定的客户端公钥加密aes密钥，使用aes密钥加密数据data。

理清了加解密逻辑，我们就可以大致琢磨一下hook代码逻辑了，首先是作为中间人的我们，如果是向服务器发送的加密后的内容，我们是无法破解的，因为我们没有服务器的私钥，但是看到客户端的原始数据对我们来说并不难，服务器返回的内容，我们可以顺利解密，因为客户端的私钥我们可以知道，同时，只要不刷新浏览器，secret: dd44f119-139d-44f0-83d1-2368177c8b7e是不会变动的，基本满足了代码逻辑需求，可以实现修改数据包重放了和返回结果的查看了。


这里来看一个功能点，登录，由于前面的解析，其实只要请求包中的secret: 227d83cf-9959-400b-8d24-4d0de6226bed和key参数不动，我们就可以一直使用一样的aes密钥对请求包进行加密，直接改动data即可，其他东西不需要改动：

yakit热加载配置如下，这个可以直接实现爆破：

```
{"data":"{{yak(handle|{"mobile":"{{payload(user_top10)}}","password":"{{payload(pass_top25)}}","wechatProId":""})}}","key":"J/7yaz3UskJHxGByhVKGYi37RRmUA6A89AOAIgs2LfImf3GlpuBiRwYP1NW0l4eWGHKdG12ECNjlqsvbYzQmeaynyWHYCs6iT1AbmIPPvWRMC5ZCYx9qoHLX6QU6+l9zYuFJ8nrG8lSiK6/qAkcH9nf05KEHABUBtKMP0o0adJU="}
```

![](./img-19.webp)

热加载代码，在对加密逻辑完全理解后，我们的代码其实只是实现了一个aesecb加密：

```
handle = func(param) {

    // 在这里可以直接返回一个字符串

    key = "L63SjjyEiJPIOvNq"

    data = codec.AESECBEncrypt(key /*type: []byte*/, param, nil /*type: []byte*/)~

    data1 = codec.EncodeBase64(data)

    return  string(data1)

}
```

![](./img-20.webp)

如果加密失败的话，返回的是网络不给力的错误：

![](./img-21.webp)

修改一下请求，测试一下，成功了：

![](./img-22.webp)

接下来是对响应的处理：

```
mirrorHTTPFlow = func(req, rsp, params) {

    _, body = poc.Split(rsp)

    body = json.loads(body)

    data =  body.data

    key = body.key

    PRIVATE_KEY = "-----BEGIN RSA PRIVATE KEY-----\nMIICWwIBAAKBgG2B6cIVSDO5MidJRXIoylW0W51fTsim6V5098HGYNd3tV/nzVpNcvxmsVS88sbYAYhtQd/orsAAnuh7Y16ZSGSod0mSYOGsS39TKK0aGNXT9ljKTrk4f1smYqT0P5O8pBNaq8IHnf1BjGne5gp4MpUYEuUIb3VSA5cxiQrJubbrAgMBAAECgYAPKQokrW+WgZAY8kLkABOq89IvIk+05a6vPgBC2mTzz4XTpjK+yrQdj1YDhjkSIDtuGLoi9oKi4DMful1SbmQgJOpqOL3onTwj3woia/xz7ol5CGaqbhV10h+Ie/9TJLRg7hwiqzEI+t6LXdQaa7YyHep6ZzHb9Z70lmgCu2zHsQJBALBYywNV2sioIxjYm5NqMfGV3PMwCBnHo6gV1m+53/ngowVBUHetjUbWdBOY60SDYwQcbGgSTqxWitbDzniK02MCQQCe+GZCvpSyWjj0Bw/NMkvhUk2u5JnK8tv85LPIVGfU8qAlMYn83BbSHznPt8UO7iZAo7S05bz+le8OfKIM29jZAkAKhLFPOJ69GzJEuB7Hcy0ZcMvmAXZqOzsqumq47UhLujdfB99J1CM6F26DALr/siqEw0FAD997bgoH91PoYrdrAkBBtqb3AjcPfvI6Fc03Yooxa0dHe6IDXd8ILDYRIqsFQQJoPZEv4H7ifxvzvKCN6m4PnFxvxuQYTTxTvbtzG1IJAkEAiRQWwyuAC9FAbZsHGz78vg3gCkOSRzZJZp72ALSYIjGfXBIoI/hltogvd7ja66+xEqu7OyI9v6sG3qP9lyem2g==\n-----END RSA PRIVATE KEY-----"

    aeskey = codec.RSADecryptWithPKCS1v15(PRIVATE_KEY, codec.DecodeBase64(key)~)~

    data = codec.AESECBDecrypt(aeskey /*type: []byte*/, codec.DecodeBase64(data /*type: string*/)~, iv /*type: []byte*/)~

    return  string(data)

}
```

值得注意的是，Yak语言本身不难理解，但是很多细节需要注意：

![](./img-23.webp)

解密成功：

![](./img-24.webp)

ok，到这里基本上已经完成了，但是局限性还是有的，由于网站密钥的获取机制，不能点击刷新，否则rsa密钥变动就不好了，如果要修改其他的请求包，而不想抓取aes密钥的话，直接把这里的key覆盖过去即可。

然后是自动化工具的引入，把未加密的流量导入到自动化工具中，然后自动化工具再引入到yakit，并由yakit处理完响应内容，再返回给自动化工具即可，yakit支持这种处理方式，不过这里的请求数据包无法全自动解密，这里不太适用。

![](./img-25.webp)


说在最后，yakit本身做得挺不错的，但是yakit的生态其实还有待完善，如果不是burp在这个站点的抓包问题，还是很少考虑到yakit。上述的功能，burp都有相应的插件可供实现，而且由于学习成本的因素，以及功能实现的代码案例数量，个人还是更倾向于Python而不是Yaklang，当然，这只是个人喜好，毕竟都可以完成需求。