---
title: "JS逆向"
published: 2024-10-18T14:25:59+08:00
description: "实战渗透项目很多时候都能遇到数据包加密的情况，很多时候会觉得棘手，因为很多改包的动作无法实现，但是这样不完全是坏处，特别是一些参数加密的时候，由于数据包加密，所以他们天然存在WAF绕过，将我们的payload加入JS加密的文本中传输，WAF"
category: "JS逆向"
tags: ["JS逆向", "Web安全"]
draft: false
lang: zh_CN
---
## 前言

实战渗透项目很多时候都能遇到数据包加密的情况，很多时候会觉得棘手，因为很多改包的动作无法实现，但是这样不完全是坏处，特别是一些参数加密的时候，由于数据包加密，所以他们天然存在WAF绕过，将我们的payload加入JS加密的文本中传输，WAF几乎很难识别。

目前有两种解决方案，一种是扣JS代码，获取所有的加密函数，中间很容易遇到函数嵌套，陷入扣代码的困局，还有一种是JS-RPC的解决方案，详情可以参考：

```
https://xz.aliyun.com/t/14629?time__1311=GqAhYK0KBKAIP05DKBOxmODRrzc6LK%3D63x#toc-2
```

JS-RPC，详情查看使用方式配合上文食用：

```
https://github.com/jxhczhl/JsRpc
```

简单记录一些遇到的网站，以及如何配合burp插件，方便我们进行渗透：

## 一、常规扣代码解密

返回数据包中带有encrypt_data：

![](./img-01.webp)

浏览器ctrl+shift+f搜索encrypt_data，找到对应的JS代码文件，找到符合要求的，必须为某方法，全部包含该参数的，而非只取某个值，打上断点可以看URL是否正确，以及参数是否对应：

![](./img-02.webp)

控制台再次确认参数是否找正确了：

![](./img-03.webp)

源码里面点进去，找到相关函数：

![](./img-04.webp)

把相关的内容放到本地进行调试：

这里出现错误，W未定义：

![](./img-05.webp)

把W也复制过来：

![](./img-06.webp)

继续把J也复制过来，中间还会遇到好几个函数缺失，都复制过来即可：

![](./img-07.webp)

这里就算是逆向完成了，接下来就要做代码层面的嵌入了，用python的execjs库即可：

pip install pyexecjs2

demo01.py

```
import requests
import execjs

headers = {
    'accept': 'application/json, text/plain, */*',
    'accept-language': 'zh-CN',
    'cache-control': 'no-cache',
    'content-type': 'application/x-www-form-urlencoded',
    'origin': 'https://rxxx',
    'pragma': 'no-cache',
    'priority': 'u=1, i',
    'referer': 'https://xxx/',
    'sec-fetch-dest': 'empty',
    'sec-fetch-mode': 'cors',
    'sec-fetch-site': 'cross-site',
    'user-agent': 'Mozilla/5.0Â\xa0(compatible;Â\xa0Baiduspider-render/2.0;Â\xa0+http://www.baidu.com/search/spider.html)',
}

data = {
    'page': '1',
    'num': '8',
    'type': '榜单',
}

response = requests.post('https://xxxn/web/webSiteCaNews', headers=headers, data=data)
encrypt_data= response.json()['encrypt_data']
print(encrypt_data)

decrypt = execjs.compile(open('./demo01.js', 'r', encoding='utf-8').read()).call('Z',encrypt_data)
print(decrypt)
```

demo01.js

```
function X(f) {
    for (var c = new Array(0,4,536870912,536870916,65536,65540,536936448,536936452,512,516,536871424,536871428,66048,66052,536936960,536936964), s = new Array(0,1,1048576,1048577,67108864,67108865,68157440,68157441,256,257,1048832,1048833,67109120,67109121,68157696,68157697), v = new Array(0,8,2048,2056,16777216,16777224,16779264,16779272,0,8,2048,2056,16777216,16777224,16779264,16779272), C = new Array(0,2097152,134217728,136314880,8192,2105344,134225920,136323072,131072,2228224,134348800,136445952,139264,2236416,134356992,136454144), h = new Array(0,262144,16,262160,0,262144,16,262160,4096,266240,4112,266256,4096,266240,4112,266256), m = new Array(0,1024,32,1056,0,1024,32,1056,33554432,33555456,33554464,33555488,33554432,33555456,33554464,33555488), F = new Array(0,268435456,524288,268959744,2,268435458,524290,268959746,0,268435456,524288,268959744,2,268435458,524290,268959746), w = new Array(0,65536,2048,67584,536870912,536936448,536872960,536938496,131072,196608,133120,198656,537001984,537067520,537004032,537069568), R = new Array(0,262144,0,262144,2,262146,2,262146,33554432,33816576,33554432,33816576,33554434,33816578,33554434,33816578), _ = new Array(0,268435456,8,268435464,0,268435456,8,268435464,1024,268436480,1032,268436488,1024,268436480,1032,268436488), j = new Array(0,32,0,32,1048576,1048608,1048576,1048608,8192,8224,8192,8224,1056768,1056800,1056768,1056800), b = new Array(0,16777216,512,16777728,2097152,18874368,2097664,18874880,67108864,83886080,67109376,83886592,69206016,85983232,69206528,85983744), S = new Array(0,4096,134217728,134221824,524288,528384,134742016,134746112,16,4112,134217744,134221840,524304,528400,134742032,134746128), t = new Array(0,4,256,260,0,4,256,260,1,5,257,261,1,5,257,261), n = f.length > 8 ? 3 : 1, i = new Array(32 * n), A = new Array(0,0,1,1,1,1,1,1,0,1,1,1,1,1,1,0), r, p, d = 0, e = 0, x, l = 0; l < n; l++) {
        var o = f.charCodeAt(d++) << 24 | f.charCodeAt(d++) << 16 | f.charCodeAt(d++) << 8 | f.charCodeAt(d++)
          , a = f.charCodeAt(d++) << 24 | f.charCodeAt(d++) << 16 | f.charCodeAt(d++) << 8 | f.charCodeAt(d++);
        x = (o >>> 4 ^ a) & 252645135,
        a ^= x,
        o ^= x << 4,
        x = (a >>> -16 ^ o) & 65535,
        o ^= x,
        a ^= x << -16,
        x = (o >>> 2 ^ a) & 858993459,
        a ^= x,
        o ^= x << 2,
        x = (a >>> -16 ^ o) & 65535,
        o ^= x,
        a ^= x << -16,
        x = (o >>> 1 ^ a) & 1431655765,
        a ^= x,
        o ^= x << 1,
        x = (a >>> 8 ^ o) & 16711935,
        o ^= x,
        a ^= x << 8,
        x = (o >>> 1 ^ a) & 1431655765,
        a ^= x,
        o ^= x << 1,
        x = o << 8 | a >>> 20 & 240,
        o = a << 24 | a << 8 & 16711680 | a >>> 8 & 65280 | a >>> 24 & 240,
        a = x;
        for (var u = 0; u < A.length; u++)
            A[u] ? (o = o << 2 | o >>> 26,
            a = a << 2 | a >>> 26) : (o = o << 1 | o >>> 27,
            a = a << 1 | a >>> 27),
            o &= -15,
            a &= -15,
            r = c[o >>> 28] | s[o >>> 24 & 15] | v[o >>> 20 & 15] | C[o >>> 16 & 15] | h[o >>> 12 & 15] | m[o >>> 8 & 15] | F[o >>> 4 & 15],
            p = w[a >>> 28] | R[a >>> 24 & 15] | _[a >>> 20 & 15] | j[a >>> 16 & 15] | b[a >>> 12 & 15] | S[a >>> 8 & 15] | t[a >>> 4 & 15],
            x = (p >>> 16 ^ r) & 65535,
            i[e++] = r ^ x,
            i[e++] = p ^ x << 16
    }
    return i
}
var T = {
    exports: {}
};

var h = typeof global == "object" && global;

(function(f, c) {
    (function(s) {
        var v = c
          , C = f && f.exports == v && f
          , h = typeof P == "object" && P;
        (h.global === h || h.window === h) && (s = h);
        var m = function(t) {
            this.message = t
        };
        m.prototype = new Error,
        m.prototype.name = "InvalidCharacterError";
        var F = function(t) {
            throw new m(t)
        }
          , w = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
          , R = /[\t\n\f\r ]/g
          , _ = function(t) {
            t = String(t).replace(R, "");
            var n = t.length;
            n % 4 == 0 && (t = t.replace(/==?$/, ""),
            n = t.length),
            (n % 4 == 1 || /[^+a-zA-Z0-9/]/.test(t)) && F("Invalid character: the string to be decoded is not correctly encoded.");
            for (var i = 0, A, r, p = "", d = -1; ++d < n; )
                r = w.indexOf(t.charAt(d)),
                A = i % 4 ? A * 64 + r : r,
                i++ % 4 && (p += String.fromCharCode(255 & A >> (-2 * i & 6)));
            return p
        }
          , j = function(t) {
            t = String(t),
            /[^\0-\xFF]/.test(t) && F("The string to be encoded contains characters outside of the Latin1 range.");
            for (var n = t.length % 3, i = "", A = -1, r, p, d, e, x = t.length - n; ++A < x; )
                r = t.charCodeAt(A) << 16,
                p = t.charCodeAt(++A) << 8,
                d = t.charCodeAt(++A),
                e = r + p + d,
                i += w.charAt(e >> 18 & 63) + w.charAt(e >> 12 & 63) + w.charAt(e >> 6 & 63) + w.charAt(e & 63);
            return n == 2 ? (r = t.charCodeAt(A) << 8,
            p = t.charCodeAt(++A),
            e = r + p,
            i += w.charAt(e >> 10) + w.charAt(e >> 4 & 63) + w.charAt(e << 2 & 63) + "=") : n == 1 && (e = t.charCodeAt(A),
            i += w.charAt(e >> 2) + w.charAt(e << 4 & 63) + "=="),
            i
        }
          , b = {
            encode: j,
            decode: _,
            version: "1.0.0"
        };
        if (v && !v.nodeType)
            if (C)
                C.exports = b;
            else
                for (var S in b)
                    b.hasOwnProperty(S) && (v[S] = b[S]);
        else
            s.base64 = b
    }
    )(global)
}
)(T, T.exports);
const J = T.exports;

function Z(f) {
    return JSON.parse(W("sjdqmp20161205#_316@gfmt", J.decode(f), 0, 0, "012345677890123", 1))
}
function W(f, c, s, v, C, h) {
    var m = new Array(16843776,0,65536,16843780,16842756,66564,4,65536,1024,16843776,16843780,1024,16778244,16842756,16777216,4,1028,16778240,16778240,66560,66560,16842752,16842752,16778244,65540,16777220,16777220,65540,0,1028,66564,16777216,65536,16843780,4,16842752,16843776,16777216,16777216,1024,16842756,65536,66560,16777220,1024,4,16778244,66564,16843780,65540,16842752,16778244,16777220,1028,66564,16843776,1028,16778240,16778240,0,65540,66560,0,16842756), F = new Array(-2146402272,-2147450880,32768,1081376,1048576,32,-2146435040,-2147450848,-2147483616,-2146402272,-2146402304,-2147483648,-2147450880,1048576,32,-2146435040,1081344,1048608,-2147450848,0,-2147483648,32768,1081376,-2146435072,1048608,-2147483616,0,1081344,32800,-2146402304,-2146435072,32800,0,1081376,-2146435040,1048576,-2147450848,-2146435072,-2146402304,32768,-2146435072,-2147450880,32,-2146402272,1081376,32,32768,-2147483648,32800,-2146402304,1048576,-2147483616,1048608,-2147450848,-2147483616,1048608,1081344,0,-2147450880,32800,-2147483648,-2146435040,-2146402272,1081344), w = new Array(520,134349312,0,134348808,134218240,0,131592,134218240,131080,134217736,134217736,131072,134349320,131080,134348800,520,134217728,8,134349312,512,131584,134348800,134348808,131592,134218248,131584,131072,134218248,8,134349320,512,134217728,134349312,134217728,131080,520,131072,134349312,134218240,0,512,131080,134349320,134218240,134217736,512,0,134348808,134218248,131072,134217728,134349320,8,131592,131584,134217736,134348800,134218248,520,134348800,131592,8,134348808,131584), R = new Array(8396801,8321,8321,128,8396928,8388737,8388609,8193,0,8396800,8396800,8396929,129,0,8388736,8388609,1,8192,8388608,8396801,128,8388608,8193,8320,8388737,1,8320,8388736,8192,8396928,8396929,129,8388736,8388609,8396800,8396929,129,0,0,8396800,8320,8388736,8388737,1,8396801,8321,8321,128,8396929,129,1,8192,8388609,8193,8396928,8388737,8193,8320,8388608,8396801,128,8388608,8192,8396928), _ = new Array(256,34078976,34078720,1107296512,524288,256,1073741824,34078720,1074266368,524288,33554688,1074266368,1107296512,1107820544,524544,1073741824,33554432,1074266112,1074266112,0,1073742080,1107820800,1107820800,33554688,1107820544,1073742080,0,1107296256,34078976,33554432,1107296256,524544,524288,1107296512,256,33554432,1073741824,34078720,1107296512,1074266368,33554688,1073741824,1107820544,34078976,1074266368,256,33554432,1107820544,1107820800,524544,1107296256,1107820800,34078720,0,1074266112,1107296256,524544,33554688,1073742080,524288,0,1074266112,34078976,1073742080), j = new Array(536870928,541065216,16384,541081616,541065216,16,541081616,4194304,536887296,4210704,4194304,536870928,4194320,536887296,536870912,16400,0,4194320,536887312,16384,4210688,536887312,16,541065232,541065232,0,4210704,541081600,16400,4210688,541081600,536870912,536887296,16,541065232,4210688,541081616,4194304,16400,536870928,4194304,536887296,536870912,16400,536870928,541081616,4210688,541065216,4210704,541081600,0,541065232,16,16384,541065216,4210704,16384,4194320,536887312,0,541081600,536870912,4194320,536887312), b = new Array(2097152,69206018,67110914,0,2048,67110914,2099202,69208064,69208066,2097152,0,67108866,2,67108864,69206018,2050,67110912,2099202,2097154,67110912,67108866,69206016,69208064,2097154,69206016,2048,2050,69208066,2099200,2,67108864,2099200,67108864,2099200,2097152,67110914,67110914,69206018,69206018,2,2097154,67108864,67110912,2097152,69208064,2050,2099202,69208064,2050,67108866,69208066,69206016,2099200,0,2,69208066,0,2099202,69206016,2048,67108866,67110912,2048,2097154), S = new Array(268439616,4096,262144,268701760,268435456,268439616,64,268435456,262208,268697600,268701760,266240,268701696,266304,4096,64,268697600,268435520,268439552,4160,266240,262208,268697664,268701696,4160,0,0,268697664,268435520,268439552,266304,262144,266304,262144,268701696,4096,64,268697664,4096,266304,268439552,64,268435520,268697600,268697664,268435456,262144,268439616,0,268701760,262208,268435520,268697600,268439552,268439616,0,268701760,266240,266240,4160,4160,262208,268435456,268701696), t = X(f), n = 0, i, A, r, p, d, e, x, l, o, a, u, G, M, N, E = c.length, q = 0, U = t.length == 32 ? 3 : 9;
    U == 3 ? l = s ? new Array(0,32,2) : new Array(30,-2,-2) : l = s ? new Array(0,32,2,62,30,-2,64,96,2) : new Array(94,62,-2,32,64,2,30,-2,-2),
    h == 2 ? c += "        " : h == 1 ? s && (r = 8 - E % 8,
    c += String.fromCharCode(r, r, r, r, r, r, r, r),
    r === 8 && (E += 8)) : h || (c += "\0\0\0\0\0\0\0\0");
    var y = ""
      , I = "";
    for (v == 1 && (o = C.charCodeAt(n++) << 24 | C.charCodeAt(n++) << 16 | C.charCodeAt(n++) << 8 | C.charCodeAt(n++),
    u = C.charCodeAt(n++) << 24 | C.charCodeAt(n++) << 16 | C.charCodeAt(n++) << 8 | C.charCodeAt(n++),
    n = 0); n < E; ) {
        for (e = c.charCodeAt(n++) << 24 | c.charCodeAt(n++) << 16 | c.charCodeAt(n++) << 8 | c.charCodeAt(n++),
        x = c.charCodeAt(n++) << 24 | c.charCodeAt(n++) << 16 | c.charCodeAt(n++) << 8 | c.charCodeAt(n++),
        v == 1 && (s ? (e ^= o,
        x ^= u) : (a = o,
        G = u,
        o = e,
        u = x)),
        r = (e >>> 4 ^ x) & 252645135,
        x ^= r,
        e ^= r << 4,
        r = (e >>> 16 ^ x) & 65535,
        x ^= r,
        e ^= r << 16,
        r = (x >>> 2 ^ e) & 858993459,
        e ^= r,
        x ^= r << 2,
        r = (x >>> 8 ^ e) & 16711935,
        e ^= r,
        x ^= r << 8,
        r = (e >>> 1 ^ x) & 1431655765,
        x ^= r,
        e ^= r << 1,
        e = e << 1 | e >>> 31,
        x = x << 1 | x >>> 31,
        A = 0; A < U; A += 3) {
            for (M = l[A + 1],
            N = l[A + 2],
            i = l[A]; i != M; i += N)
                p = x ^ t[i],
                d = (x >>> 4 | x << 28) ^ t[i + 1],
                r = e,
                e = x,
                x = r ^ (F[p >>> 24 & 63] | R[p >>> 16 & 63] | j[p >>> 8 & 63] | S[p & 63] | m[d >>> 24 & 63] | w[d >>> 16 & 63] | _[d >>> 8 & 63] | b[d & 63]);
            r = e,
            e = x,
            x = r
        }
        e = e >>> 1 | e << 31,
        x = x >>> 1 | x << 31,
        r = (e >>> 1 ^ x) & 1431655765,
        x ^= r,
        e ^= r << 1,
        r = (x >>> 8 ^ e) & 16711935,
        e ^= r,
        x ^= r << 8,
        r = (x >>> 2 ^ e) & 858993459,
        e ^= r,
        x ^= r << 2,
        r = (e >>> 16 ^ x) & 65535,
        x ^= r,
        e ^= r << 16,
        r = (e >>> 4 ^ x) & 252645135,
        x ^= r,
        e ^= r << 4,
        v == 1 && (s ? (o = e,
        u = x) : (e ^= a,
        x ^= G)),
        I += String.fromCharCode(e >>> 24, e >>> 16 & 255, e >>> 8 & 255, e & 255, x >>> 24, x >>> 16 & 255, x >>> 8 & 255, x & 255),
        q += 8,
        q == 512 && (y += I,
        I = "",
        q = 0)
    }
    if (y += I,
    y = y.replace(/\0*$/g, ""),
    !s) {
        if (h === 1) {
            var E = y.length
              , O = 0;
            E && (O = y.charCodeAt(E - 1)),
            O <= 8 && (y = y.substring(0, E - O))
        }
        y = decodeURIComponent(escape(y))
    }
    return y
}



// encrypt_data ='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'
//
// console.log(Z(encrypt_data))
```

这样就基本实现了相关的功能，作为渗透测试人员来说，当然不希望使用pycharm进行渗透，接下来就是集成到burp中去了：

这里使用autoDecoder插件来实现：

少量修改demo的代码：

```
from flask import Flask
import execjs
from flask import request
import json

app = Flask(__name__)

@app.route('/encode',methods=["POST"])
def encrypt():
    param = request.form.get('dataBody')  # 获取  post 参数
    print(param)
    return param

@app.route('/decode',methods=["POST"]) # 解密
def decrypt():
    param = request.form.get('dataBody')  # 获取  post 参数
    data = json.loads(param)
    encrypt_data = data.get('encrypt_data', None)
    print(encrypt_data)
    decrypt = execjs.compile(open('./demo01.js', 'r', encoding='utf-8').read()).call('Z',encrypt_data)
    return decrypt



if __name__ == '__main__':
    app.debug = True  # 设置调试模式，生产模式的时候要关掉debug
    app.run(host="0.0.0.0", port=8888)
```

![](./img-08.webp)

测试：

![](./img-09.webp)

随后在相关模块中就可以直接看到对应的明文了：

![](./img-10.webp)

这种方法看起来比较完美了，但是仍然会有一些较为麻烦的地方，比如这里使用的是execjs框架执行指定的JS代码，理想状态是好的。 **但是** ，如果目标环境的加密很复杂，想要写出这种代码就会非常困难，但是项目中很难给这么多时间调试，所以需要另外一个比较快速的方案。


## 二、JS-RPC


扣JS代码实在是太麻烦了，JS-RPC采用了直接调用的方式解决加解密的问题，就可以规避手动扣代码，使用方法参考上面的教程，这里记录如何和autodecoder联动：

这是JS-RPC的服务端：

```
http://127.0.0.1:12080/go?group=zzz&action=enc&param=asdasd
```

![](./img-11.webp)

使用autodecoder来进行嵌入加密了：

![](./img-12.webp)

encryptdata.py

```
import json  
import urllib  
  
import requests  
  
  
  
def encrypt_data(data):  
    url = json.dumps(data)  
    url = urllib.parse.quote(url)  
    url = 'http://127.0.0.1:12080/go?group=zzz&action=enc&param='+url  
    print(url)  
    response = requests.get(url)  
    data = response.json()  
    encryptdata = data.get("data")  
    print(encryptdata)  
    return encryptdata
```

demo.py

```
# -*- coding:utf-8 -*-  
  
from flask import Flask, request  
import re  
from encryptdata import encrypt_data  
  
app = Flask(__name__)  
  
  
@app.route('/encode', methods=["POST"])  # 不要修改 不要修改 不要修改 永远都是POST获取参数，不管源数据包GET方法还是POST方法  
def encrypt():  
    body = request.form.get('dataBody')  # 获取  post 参数 必需必需必需   获取数据包内body的内容  
    #headers = request.form.get('dataHeaders')  # 获取  post 参数  可选   获取数据包内的数据头，需要勾选<对数据头进行处理>按钮  
    #reqresp = request.form.get('requestorresponse')  # 获取  requestorresponse 参数  可选   获取是请求还是响应包，需要勾选<请求响应不同加解密>按钮  
    # 被#隔开的部分是处理header头的部分  
    ################################################################  
    # if reqresp != "request":    #     return headers + "\r\n\r\n\r\n\r\n" + body    # if headers is not None:  # 开启了请求头加密  
    #     try:  
    #         # 获取第一行  
    #         first_line = headers.split("\n")[0].strip()  
    #         print(f"first_line: {first_line}")    #         # 1.获取method  
    #         method = first_line.split(" ")[0].strip()    #         print(f"method: {method}")    #         # 2.获取url  
    #         full_path_url = first_line.split(" ")[1].strip().split("?")    #         print(f"full_path_url: {full_path_url}")    #         url = full_path_url[0].strip()    #         print(f"url: {url}")    #         # 3.获取query_string  
    #         if len(full_path_url) >= 2:    #             query_string = first_line.split(" ")[1].strip().split("?")[1].strip()    #         else:    #             query_string = None    #         print(f"query_string: {query_string}")    #         # 4.获取body  
    #         payload_string = body    #         print(f"payload_string: {payload_string}")    #         sign_headers = gen_sign(method=method, url=url, query_string=query_string, payload_string=payload_string)    #         print(f"sign_headers: {sign_headers}")    #         # 5.开始替换（先删除后增加）  
    #         # 定义正则表达式模式  
    #         key_pattern = r"Key: [a-f0-9]+.*\n?"  
    #         timestamp_pattern = r"Timestamp: \d+\.\d+.*\n?"    #         sign_pattern = r"Sign: [a-f0-9]+.*\n?"    #         # 替换匹配的字符串为空字符串，同时忽略大小写  
    #         headers = re.sub(key_pattern, '', headers, flags=re.IGNORECASE)  
    #         headers = re.sub(timestamp_pattern, '', headers, flags=re.IGNORECASE)    #         headers = re.sub(sign_pattern, '', headers, flags=re.IGNORECASE)    #         add_sign_headers = "\r\n".join([f"{key}: {sign_headers[key]}" for key in sign_headers.keys()])    #         headers += add_sign_headers    #         # print(headers)    #     except:    #         pass  
    #return headers + "\r\n\r\n\r\n\r\n" + body  # 返回值为固定格式，不可更改 必需必需必需  
    ################################################################  
    ################################################################  
    encryptdata=encrypt_data(body)  
    return encryptdata # 返回值为固定格式，不可更改 必需必需必需  
  
  
@app.route('/decode', methods=["POST"])  
def decrypt():  
    body = request.form.get('dataBody')  # 获取  post 参数 必需  
    headers = request.form.get('dataHeaders')  # 获取  post 参数  可选  
    return headers + "\r\n\r\n\r\n\r\n" + body  
  
  
if __name__ == '__main__':  
    app.debug = True  # 设置调试模式，生产模式的时候要关掉debug  
    app.run(host="0.0.0.0", port=8888)
```

实现的一个效果大概如下：


![](./img-13.webp)

大概逻辑如下：burp明文-->autodecoder-->python Flask-->js-rpc加密返回结果，这里是加密完成了，处理一下解密：

使用同样的方法，确认一下解密函数的所在位置：
![](./img-14.webp)

![](./img-15.webp)

再次定义函数，尝试解密：

```
注入代码：xxx

var demo = new Hlclient("ws://127.0.0.1:12080/ws?group=zzz");


window.decode = d

demo.regAction("decode", function (resolve, param) {
    var res = decode(String(param));
    resolve(res);
})
```

```
http://127.0.0.1:12080/go?group=zzz&action=decode&param=HOy2E7rFAyTFuv1vr1QHq7cHdct8QmlIxHspZJD61rpEqNCa92LNL7ViLIGcmg6pulMs2nYkE0lATS0jgP5rPQ==
```

![](./img-16.webp)
最后实现效果，但是这个网站参数较多，只是这样还无法完全使用，但是步骤一致，不做演示:

![](./img-17.webp)


后续有待更新。。。。。