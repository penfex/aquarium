# vendor/ —— 原站的 3D 运行时与素材（CC0 1.0）

这里的 JS 是原站 <https://cda-social.github.io/aquarium/> 的**编译产物**，由 `tools/prep-vendor.mjs` 处理得到：

1. 文件名去掉 content hash，camelCase → kebab-case（对照表见 `rename.json`）
2. 页面入口 chunk 命名为 `entry-<页面>.js`
3. 模块之间的相对 import 全部改写
4. prettier 统一排版

产物本身**没有压缩**：注释、CSS 文本、中文说明都保留着，所以格式化之后基本能读。局部变量名是打包器缩短过的（`e`、`t`、`n`…），看结构没问题，逐行改逻辑要先读懂上下文。

## 想改哪里？

| 想做的事 | 文件 |
|---|---|
| 宝莲灯水槽的场景（水草、布光、鱼群） | `entry-tetra-tank.js` |
| 日本淡水鱼水槽 | `entry-oikawa-tank.js` |
| 寿司店活鱼池 / 花园鳗水槽 | `entry-ikesu-tank.js` / `entry-chinanago-tank.js` |
| 鱿鱼水槽（大小共用） | `entry-squid-tank.js` |
| 玩偶水槽 | `entry-plush-tank.js` |
| 鱼的游动姿态（巡游、冲刺、转弯、悬停…） | `swim-style.js`、`merge.js` |
| 鱼的形体/贴图拼装 | `tetra.js`、`oikawa.js`、`squid.js`、`shape.js`、`skin.js` |
| 水草（种植、叶片轮廓、地毯草） | `plants.js`、`sword.js`、`hairgrass.js` |
| 石头/底砂/沉木 | `rocks.js`、`shape.js`、`space.js` |
| 鱼群 AI、跟随 | `school.js`、`follow-count.js`、`swimmers.js` |
| 光柱、粒子、阴影、水面 | `shaft.js`、`particles.js`、`fish-shadow.js`、`pass.js` |
| 底部 UI（视角/体验/低画质） | `tank-ui.js` |
| 共用运行时（加载、相机、性能面板） | `main.js` |
| 模型画廊页面 | `entry-gallery.js` |

> 文案不在这里：所有用户可见的文字都搬到了 `src/i18n/*.json`，代码里只剩 `__t("key")`。
> `vendor/js/site.js`（原站的语言切换+返回首页）已被 `src/js/site-chrome.js` 取代，不再保留。

## 素材

`_origin/`（git 忽略，由 `tools/mirror.py` 生成）里是原站全量素材：`fish/`（349 个 glb + 贴图）、`aquarium/`、`stones/`、`plants/`、`plush/`、`squid/`、`egi/`、`shrimp/`、`tenaga/`、`ikesu/`、`audio/`、`kit/`（模型分发包）。

授权：模型、贴图、动作代码是 **CC0 1.0**（见 `docs/kit-LICENSE.txt`），可自由使用、修改、商用；three.js 另按 MIT。
