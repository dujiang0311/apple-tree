# 苹果树

[打开苹果品种图鉴](https://dujiang0311.github.io/apple-tree/) · [红富士](https://dujiang0311.github.io/apple-tree/#apple/fuji) · [风味指南](https://dujiang0311.github.io/apple-tree/#flavors)

一本可以按口感查找苹果的中文水彩图鉴，收录 36 个条目。既有红富士、金冠、瑞雪等熟悉的名字，也介绍天水花牛这样的产区名称。条目涵盖栽培品种、品种系、商品名与地域称呼。

![苹果树水彩果园](./assets/orchard.webp)

## 逛图鉴

- 试着搜「黄元帅」找到金冠，搜「Granny Smith」找到澳洲青苹。中英文名称和别名优先匹配。
- 试试「脆甜」「又脆又甜」「脆甜多汁」或「富士 多汁」。也能用风味和果皮颜色一起筛选。
- 点开插图，阅读品种特点和口感说明。可在结果中翻看前后条目，复制地址栏链接即可分享当前品种。
- 点「随机一颗」认识一颗陌生的苹果。

## 本地运行

用浏览器打开 `index.html` 即可。也可以在项目根目录运行以下命令，访问 [本地预览](http://127.0.0.1:4173/)。

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

页面使用 HTML、CSS 与原生 JavaScript。字体和图片随站点提供，搜索在浏览器内完成，无需账号、数据库、构建步骤或外部 API。GitHub Pages 的发布源为 `main` 分支的根目录，资源使用相对路径，详情使用 URL 片段。

## 维护与测试

- `orchard.js` 存放条目、关键词和来源。每个条目有唯一的链接标识与插图编号。
- `search.js` 负责名称归一化、别名、口感同义词与筛选排序。
- `app.js` 负责展示和导航。桌面端支持方向键翻页、Esc 关闭。
- 使用 Node.js 运行 `node --test tests/*.test.cjs` 可检查所有名称和别名，以及多词检索、筛选和空结果。不需要安装依赖。

## 资料和许可

- 本项目代码以 [MIT 许可](./LICENSE) 开源。
- [Ma Shan Zheng](https://github.com/google/fonts/tree/main/ofl/mashanzheng) 是手写标题字体。项目仅打包所需字形的 WOFF2 子集，沿用 [SIL Open Font License 1.1](./assets/fonts/OFL.txt)。版权归 The Ma Shan Zheng Project Authors。
- `assets/orchard.webp` 和 `assets/orchard-mobile.webp` 是桌面与手机横幅。`assets/apples.webp`、`assets/garden.webp`、`assets/world.webp` 是三张品种插图集。五幅水彩图均为本项目使用内置 ImageGen 生成，配图仅示意外观。图标为项目内绘制的 SVG。
- 条目用日常语言概括风味。实际口感会随产地、成熟度和储存条件变化。每条详情附参考链接，主要参考了[青森县苹果对策协议会](https://www.aomori-ringo.or.jp/variety/)、[华盛顿苹果协会](https://waapple.org/zh-CN/varieties/all/)、[纽约苹果协会](https://www.applesfromny.com/varieties/)、[西北农林科技大学](https://news.nwsuaf.edu.cn/mtwx/a70ebd7f13ab4a83a021aaafbbcb2768.htm)及各地农业部门的公开资料。链接指向的原文、第三方商标及字体不适用项目的 MIT 许可。
