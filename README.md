# 寻匠中国 · 焕青计划

一顶花竹帽从哪里开始编？一片碎瓷怎么开成花？沿着地图找到手艺人，从一件作品读懂一门手艺。

[寻匠中国](https://wxydayie8888.github.io/xunjiang/)　·　[English edition](https://wxydayie8888.github.io/xunjiang/en/)　·　[焕青计划](https://wxydayie8888.github.io/xunjiang/plan/)　·　[公益推荐官](https://wxydayie8888.github.io/xunjiang/plan/#voices)　·　[打开地图](https://wxydayie8888.github.io/xunjiang/atlas.html)　·　[查名录](https://wxydayie8888.github.io/xunjiang/#view=book)　·　[看作品](https://wxydayie8888.github.io/xunjiang/#view=works)　·　[动手学一课](https://wxydayie8888.github.io/xunjiang/k/1/)　·　[测手艺人格](https://wxydayie8888.github.io/xunjiang/quiz/)

### 从两位老师开始

- [周美玲 · 吉林长春](https://wxydayie8888.github.io/xunjiang/p/xb228a37a4/)　看钩针花的正反面，找一找花瓣是怎样立起来的。
- [谭素娟 · 广西环江](https://wxydayie8888.github.io/xunjiang/p/x19893daf3/)　从帽心的五角星出发，沿着竹篾看黑黄相间的纹样。

### The English edition

Explore makers by region or craft in the [directory](https://wxydayie8888.github.io/xunjiang/en/#directory). Meet the [Huanqing ambassadors](https://wxydayie8888.github.io/xunjiang/en/plan/#voices). Source profiles and the application form are available in Chinese.

### 在手机上找老师、存名片

点底栏的「找老师」，试试[河池竹编](https://wxydayie8888.github.io/xunjiang/#view=book&q=%E6%B2%B3%E6%B1%A0%E7%AB%B9%E7%BC%96)或[长春钩针](https://wxydayie8888.github.io/xunjiang/#view=book&q=%E9%95%BF%E6%98%A5%E9%92%A9%E9%92%88)。搜索会先按原词查找。找不到时，会尝试拆开地区与手艺，并在结果上方标明拆分方式。在「找老师」和「代表作」之间切换时，可以接着看刚才的列表。

打开周美玲或谭素娟老师的简介，选「看完整主页」了解作品与经历，或点「存名片」。轻点名片可全屏看原图，长按保存后转发。若浏览器不显示保存菜单，可选「单独打开原图」或「下载名片」。

### 我是乡村工匠

[填写或补充资料](https://soulmap.games/gongjiang/)　·　[查进度和领名片](https://soulmap.games/gongjiang/#pickup)

本项目是[寻匠中国](https://soulmap.games/xunjiang/)的公开阅读版。来稿、授权、审核、撤回和领取名片均在正式站办理。老师新提交的资料以正式站的审核结果为准。个人照片、联系方式、证件及取卡码请勿发到 GitHub。

### 这份图鉴收录了什么

原名录有 472 份档案，包含不同批次和不同依据的资料。拟认定公示、正式认定、培育对象和媒体报道在页面中分开标注。575 条记录涉及作品、产品、工程、合作与参赛等内容，共关联 469 位老师。AI 肖像和技艺示意图的性质见页面说明。作品归属和图片来源以各条标注为准。

### 运行和维护

本仓库保留公开前端、手艺小课、互动测试、静态资源和构建程序。批量名录、人物肖像、作品图和两篇编辑版主页在发布时从项目公开站按文件清单和 SHA-256 校验后装配。Git 历史中不保存这些完整内容包。第 36 版从已公开页面按清单校验双语页面与图鉴资源。公开名录还会向正式站读取当前已公开的投稿摘要。此请求不带登录凭据，不写入浏览器持久存储。接口不可用时只显示原名录。提交表单、存储和审核服务在原站运行。分享二维码以正式站为准，项目影片从正式站播放。收藏与最近浏览保存在当前浏览器，两个域名各自独立。

使用 Python 3.11 或更新版本、Node.js 和 curl，每次构建选一个空的新路径。

```sh
python3 -B build.py --online --out preview/xunjiang
python3 -B check.py preview/xunjiang
python3 -m http.server 8080 --bind 127.0.0.1 --directory preview
```

本地打开 `http://127.0.0.1:8080/xunjiang/`。如已有完全匹配的公开站静态导出目录，可用 `--source /path/to/xunjiang` 替代 `--online`。不需要服务器口令。

发布由维护者在 main 分支手动运行 Publish reading edition。构建不读取审核接口或收件数据库。发布前需核对原站变更与使用范围，更新相应文件清单、源代码和验收条件。若内容指纹变化，发布会停止，不会自动改动上一版。涉及编辑版勘误或下架，应同时更新两个站点，核验原链接及缓存。自动生成的个人主页及取卡状态始终由正式站控制。

详见[使用说明与署名](NOTICE.md)。
