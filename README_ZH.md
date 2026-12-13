# HKL Split-Flap Display

[English](README.md) | **中文** | [日本語](README_JA.md)

[![Release](https://img.shields.io/github/v/release/ChihayaAnonQWQ/HKL-Split-Flap-Display?label=%E4%B8%8B%E8%BD%BD%20download)](https://github.com/ChihayaAnonQWQ/HKL-Split-Flap-Display/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Minecraft](https://img.shields.io/badge/Minecraft-1.19.4%20--%201.21-62b47a.svg)](#%E4%BE%9D%E8%B5%96)
[![MTR](https://img.shields.io/badge/MTR-4.x-e2231a.svg)](#%E4%BE%9D%E8%B5%96)
[![Modrinth](https://img.shields.io/badge/Modrinth-HKL%20Split--Flap%20Display-00AF5C.svg)](https://modrinth.com/resourcepack/hkl-split-flap-display)

JCM（Joban Client Mod）翻牌显示器风格的 MTR PIDS 资源包 —— 复刻 MTR 官方服务器上
「花越线」的翻牌显示屏。

**一个资源包，两个语言版本。** 在 JCM 的 PIDS 设置里可以选到
**HKL Split-Flap Display Chinese Version** 与 **HKL Split-Flap Display Japanese Version**。
两个版本功能完全相同 —— 翻牌动画、翻牌音效、车厢数显示、快慢线识别都一致，
只是屏幕上的文字语言不同。日本語版由 **SC3818** 制作。

![游戏内实拍](https://cdn.modrinth.com/data/cached_images/2952a738036383e21ab07bcdb4b756a363791473.png)

---

## 出处与致谢

本资源包复刻的对象，是 **MTR 官方服务器（MTR Let's Play）** 上由 **Forest_E233** 修建的
**花越线（Hana-Koshi Line）** 站台上的翻牌显示器。

- 服务器介绍：<https://wiki.minecrafttransitrailway.com/zh:mtr_letsplay:start>
- 原版屏幕是 **3:2** 比例
- Joban Client Mod 的 PIDS 画布是 **2:1**（136 × 76 设计单位）

> **所以版面会有细微差别。** 画布比例不同，元素必须重新排布；
> 本包按参考图逐项标定了字号、行高、基线、徽章宽度等数值，
> 让 2:1 的画面尽量还原 3:2 原版的观感。

MTR 与 Joban Client Mod 均为其各自作者的作品，本项目与它们没有隶属关系。

---

## 安装

1. 从 [**Releases**](https://github.com/ChihayaAnonQWQ/HKL-Split-Flap-Display/releases/latest)
   或 [**Modrinth**](https://modrinth.com/resourcepack/hkl-split-flap-display)
   下载 `HKL-Split-Flap-Display.zip`，放进 `.minecraft/resourcepacks/`
   （**不要解压**，也不要把里面的文件夹再套一层）
2. 游戏内 **选项 → 资源包** 启用它
3. 放置 JCM 的 PIDS 方块，右键打开设置，在**自订显示屏格式**里二选一：

   | 选项 | 屏幕语言 |
   | --- | --- |
   | **HKL Split-Flap Display Chinese Version** | 中文 |
   | **HKL Split-Flap Display Japanese Version** | 日本語 |

   两个版本功能完全相同，只是屏幕文字语言不同。
4. 改了脚本配置后按 **F3 + T** 重载资源包即可生效

### 支持的方块

只对 **JCM 的 PIDS 方块**有效：

`jsblock:rv_pids`、`rv_pids_sil_1`、`rv_pids_sil_2`、`lcd_pids`、`pids_projector`、`pids_1a`

> **不适用于 MTR 自带的 `mtr:pids_1` … `pids_4`** —— 那些方块不支持脚本预设。

## 依赖

| 模组 | 版本 |
| --- | --- |
| Minecraft | 1.19.4 – 1.21 |
| Minecraft Transit Railway (MTR) | 4.x |
| Joban Client Mod (JCM) | 2.x |

---

## 它显示什么

| 区域 | 内容 |
| --- | --- |
| **标题** | 下班車 Next Train / 先発 Next Train |
| **種別 Type** | 车种徽章（中英双字），按车种配色 |
| **目的地 Destination** | 终点站名（中英双语），取自 MTR 路线数据 |
| **车厢数** | 中文版 `4节`、日文版 `4両`，来自 `arrival.carCount()`。**中文版默认不显示**（`CARS=1` 可开）|
| **月台 Plat.** | 月台号圆圈，用 MTR 路线颜色着色 |
| **開出 Dep. Time** | 门槛内显示倒计时 `N 分鐘`，超过门槛显示现实时刻 `xx:xx` |
| **停靠站 Stopping at** | 整条线路图：灰点＝不停靠、亮白＝停靠、终点站呼吸灯、当前站大圆点 |
| **第二班 / 第三班** | 后面两班车 |

### 翻牌显示器细节

参考图是翻牌显示器，所以本包还原了它的视觉特征：

- **正中接缝** —— 每个字格正中一条细的深色横线（按参考图 `00:18` 逐像素量出来的）
- **翻牌动画** —— 内容变化时，上半瓣往下翻，**下半瓣纹丝不动**，和真实翻牌机构一致
- **翻牌音效** —— 每次翻牌一声「咔嗒」，带坐标衰减与全局限流

---

## 运行参数（不用改脚本）

在 PIDS 方块的**自定信息**（Custom Message）里写参数：

| 参数 | 作用 | 示例 |
| --- | --- | --- |
| `MINUTES=N` | 剩余**少于** N 分钟时显示分钟倒计时，达到 N 分钟就显示现实时刻（默认 `3`，即倒计时最高到 `2 分鐘`）| `MINUTES=5` |
| `TIME=DEP` | 时间基准用**开出时间**（默认） | `TIME=DEP` |
| `TIME=ARR` | 时间基准用**到达时间**，栏目标题会变成 **到達 Arr. Time** | `TIME=ARR` |
| `SECS=1` | 剩余 **59 秒及以下**时读秒，格式与分钟一致（`59 秒 / sec`），不再显示 `0 分鐘`；60 秒仍显示 `1 分鐘`（默认关闭）| `SECS=1` |
| `ANYCOLOR=0` | 底图**只认同色**，不跨色借用（默认 `1` 允许借用） | `ANYCOLOR=0` |
| `CARS=1` | 显示车厢数（`4节` / `4両`）。**中文版默认关闭**（原版 PIDS 没有这一块），日文版默认开启 | `CARS=1` |

多个参数用空格或逗号分隔：

```
MINUTES=5 TIME=ARR SECS=1 ANYCOLOR=0 CARS=1
```

不写就用脚本顶部的默认值（`COUNTDOWN_WITHIN_MINUTES = 3`、`TIME_SOURCE = "departure"`）。

> 栏目标题会随时间基准自动切换，所以标签和值永远一致：
> 开出用 `開出 Dep. Time`，到达用 `到達 Arr. Time`。

---

## 线路号 / 车种对照

徽章的文字和颜色来自脚本顶部的 `SERVICE_OVERRIDE` 表
（`assets/jsblock/scripts/next_train_cn.js` 或 `next_train_ja.js`）。

### 中文版 —— 12 种车种

| 车种 | 中文 | English | 徽章颜色 | 建议线路号写法 | 匹配关键字 | `order` |
| --- | --- | --- | --- | --- | --- | --- |
| 快特 | 快特 | Rapid Ltd. Exp. | `#166638` 深绿 | `快特\|Rapid Ltd. Exp.` | `快特` `快速特急` `Rapid Limited Express` `Rapid Ltd. Exp.` | 12 |
| 通特 | 通特 | Com. Ltd. Exp. | `#E67E22` 橙 | `通特\|Com. Ltd. Exp.` | `通勤特急` `通勤特別急行` `通勤特别急行` `Commuter Limited Express` … | 11 |
| 特急 | 特急 | Limited Express | `#D32F2F` 红 | `特急\|Limited Express` | `特急` `特別急行` `特别急行` `Limited Express` … | 10 |
| 快急 | 快急 | Rapid Express | `#E67E22` 橙 | `快急\|Rapid Express` | `快急` `快速急行` `Rapid Express` `Rapid Exp.` | 9 |
| 通急 | 通急 | Com. Express | `#166638` 深绿 | `通急\|Com. Express` | `通急` `通勤急行` `Commuter Express` `Com. Exp.` | 8 |
| 急行 | 急行 | Express | `#166638` 深绿 | `急行\|Express` | `急行` `Ex.press` `Express` `Exp.` | 7 |
| 準急 | 準急 | Semi Express | `#27AE60` 绿 | `準急\|Semi Express` | `準急` `准急` `Semi Exp.` `Semi-Exp.` … | 6 |
| 通特 | 通特 | Com. Spec. Rapid | `#453EA5` 紫 | `通特\|Com. Spec. Rapid` | `通特快` `通勤特別快速` `通勤特别快速` `Commuter Special Rapid` … | 5 |
| 特快 | 特快 | Special Rapid | `#453EA5` 紫 | `特快\|Special Rapid` | `特快` `特別快速` `特别快速` `Special Rapid` … | 4 |
| 通快 | 通快 | Com. Rapid | `#215DB3` 蓝 | `通快\|Com. Rapid` | `通快` `通勤快速` `Commuter Rapid` `Com.Rapid` … | 3 |
| 快速 | 快速 | Rapid | `#215DB3` 蓝 | `快速\|Rapid` | `快速` `Rapid Service` `Rapid` | 2 |
| 各停 | 各停 | Local | `#3C3C3C` 灰 | `各停\|Local` | `各停` `各站停车` `各站停車` `各站` … | 1 |

### 日文版 —— 12 种车种

| 车种 | 日本語 | English | 徽章颜色 | 建议线路号写法 | 匹配关键字 | `order` |
| --- | --- | --- | --- | --- | --- | --- |
| 快特 | 快特 | Limited Express | `#166638` 深绿 | `快特\|Limited Express` | `快特` `快速特急` `Rapid Limited Express` `Rapid Ltd. Exp.` | 12 |
| 通特 | 通特 | Com-Ltd. Express | `#E67E22` 橙 | `通特\|Com-Ltd. Express` | `通勤特急` `通勤特別急行` `Commuter Limited Express` `Com. Ltd. Exp.` | 11 |
| 特急 | 特急 | Limited Express | `#D32F2F` 红 | `特急\|Limited Express` | `特急` `特別急行` `Limited Express` `Ltd. Exp.` | 10 |
| 快急 | 快急 | Rapid Express | `#E67E22` 橙 | `快急\|Rapid Express` | `快速急行` `快急` `Rapid Express` `Rapid Exp.` | 9 |
| 通急 | 通急 | Com. Express | `#166638` 深绿 | `通急\|Com. Express` | `通勤急行` `通急` `Commuter Express` `Com. Exp.` | 8 |
| 急行 | 急行 | Express | `#166638` 深绿 | `急行\|Express` | `急行` `Ex.press` `Express` `Exp.` | 7 |
| 準急 | 準急 | Semi Express | `#27AE60` 绿 | `準急\|Semi Express` | `準急` `准急` `Semi Express` | 6 |
| 通特 | 通特 | Com-Spec.Rapid | `#453EA5` 紫 | `通特\|Com-Spec.Rapid` | `通勤特別快速` `Commuter Special Rapid` `Com.Spec. Rapid` | 5 |
| 特快 | 特快 | Special Rapid | `#453EA5` 紫 | `特快\|Special Rapid` | `特別快速` `特快` `Special Rapid` `Spec. Rapid` | 4 |
| 通快 | 通快 | Com. Rapid | `#215DB3` 蓝 | `通快\|Com. Rapid` | `通勤快速` `通快` `Commuter Rapid` `Com. Rapid` | 3 |
| 快速 | 快速 | Rapid | `#215DB3` 蓝 | `快速\|Rapid` | `快速` `Rapid Service` `Rapid` | 2 |
| 各停 | 各停 | Local | `#3C3C3C` 灰 | `各停\|Local` | `各停` `各駅停車` `普通` `Local` | 1 |

每一项也认日文写法（`快速特急`、`通勤特急`、`特別急行`、`特別快速`、`通勤快速`、
`各駅停車` …）——完整关键字表见脚本。

### 填在【线路号】里

**车种只从 MTR 的「线路号」读**，所以上表的写法要填在**线路号**那一栏。
路线的**名称**填什么都不影响（填 `test`、留空都行）。

- **线路号没填时**才退回路线名称，避免徽章一片空白
- 线路号里可以用 `||` 备注 → `花越线|Hana-Koshi Line||特快|Spec. Rapid`
- **上下行方向词会被自动忽略** → `快速|Rapid||上行` 仍然显示「快速 Rapid」
  （方向对 PIDS 没意义，哪个站台只来哪个方向的车是固定的）

> 早期版本会「自动判断名称和线路号哪个更像车种」，这套逻辑已删除 ——
> 唯一来源就是线路号，行为可预测，不会因为名称里恰好带了某个词就串味。

### 往翻牌里加车种

`order` 字段决定这个车种在显示顺序里的位置。往 `const SERVICE_OVERRIDE = []`
里加一项，格式如下：

```js
{
    name: ["<匹配词>", "<另一个匹配词>"],
    color: "<徽章颜色 HEX，不带 #>",
    order: <正整数，连续>,
    zh: "<屏幕上显示的中文>",
    en: "<屏幕上显示的英文>"
}
```

默认顺序（**两版相同**，`order` 1–12）：

各停 → 快速 → 通快 → 特快 → 通特快 → 準急 → 急行 → 通急 → 快急 → 特急 → 通特 → 快特

> 从 1（各停）到 12（快特），等级越高 `order` 越大。

> **如果在中间插入新车种**，记得把它后面所有条目的 `order` 重新编号，
> 保持连续且不重复。

---

### 快慢车怎么在 MTR 里设

MTR **没有「快车 / 各停」的概念**。快车就是**另一条站台列表不同的路线**：

1. 单独建一条「快速」路线
2. **只加它会停的站台** —— 没加的站就是通过站
3. 被跳过的站会在线路图上显示成**灰点**

| 路线 | 站台数 | 线路图 |
| --- | --- | --- |
| 各停 Local | 全部 11 站 | 每个点都亮白 |
| 快速 Rapid | 只停 7 站 | 跳过的 4 站是灰点 |
| 特急 Spec. press | 只停 3 站 | 跳过的 8 站是灰点 |

> 灰点还是白点**完全**由该路线的站台列表决定，**不需要改脚本**。

线路图按**车站**（不是站台）判断底图，所以快车停在同一车站的不同站台时仍能画出整条线。

选底图时**优先挑与第一班车同色的路线**；只有找不到同色时才跨色借用
（`LINE_FALLBACK_ANY_COLOR = true`，默认值）。跨色借用的代价是：
并行的另一条线如果恰好盖得住第一班车的停站，可能被当成这条线的各停。

> 在自定信息里写 `ANYCOLOR=0` 就**只认同色**，并行线不会被误认；
> 代价是各停与快车配成**不同颜色**时，快车那屏只会画出它自己停的站。
> 也可以把常量 `LINE_FALLBACK_ANY_COLOR` 改成 `false` 当作全局默认。
> 两种行为二选一，按你服务器的配色习惯决定。

---

## 自定义

所有可调项都在脚本顶部：

| 配置 | 作用 | 默认值 |
| --- | --- | --- |
| `SS` | 超采样倍数 | `8` → 1088×608 纹理 |
| `C_*` | 完整配色 | 见脚本 |
| `SERVICE_OVERRIDE` | 车种映射表（见上） | 两版都是 12 项 |
| `SERVICE_IGNORE_EXTRA` | 要忽略的方向词 | 上行/下行/东行/… |
| `BADGE_*` | 徽章宽度、字号、折行 | 见脚本 |
| `LABELS` | 屏幕上所有写死的文字 | 见下 |
| `COUNTDOWN_WITHIN_MINUTES` | 倒计时 / 时刻的门槛 | `3` |
| `TIME_SOURCE` | 时间基准用开出还是到达 | `"departure"` |
| `TIME_SECONDS_BELOW_MINUTE` | 不足 1 分钟是否读秒 | `false` |
| `SEAM_*` | 翻牌接缝 | 启用 |
| `FLIP_*` | 翻牌动画时长 | `280` 毫秒 |
| `FLIP_ROWS_SYNC` | 多行**同时**翻牌；设为 `false` 则按行轮流翻，每行隔 500 毫秒 | `true` |
| `FLIP_SOUND` | 翻牌音效资源 | `minecraft:njr.split_flap` |
| `TERMINAL_LED_*` | 终点站呼吸灯 | 启用 |
| `STOP_BLINK_*` | 停靠站闪烁 | 关闭 |
| `CURRENT_STATION_MARK` | 当前站画大圆点 | `true` |
| `BAR_COLOR_FROM` / `PLATFORM_COLOR_FROM` | 线路条 / 月台圆圈用哪个颜色 | `"route"` |
| `LINE_FALLBACK_ANY_COLOR` | 允许底图借用不同颜色的路线（可用 `ANYCOLOR=0` 覆盖） | `true` |
| `L` | 整个版面几何 | 见脚本 |
| `F_CJK` / `F_LATIN` / `F_MONO` | 字体族 | Noto Sans CJK TC Medium / Noto Sans SemiBold / Monospaced |

### 屏幕上写死的词

标题、栏目标题、第二/三班标签都在 `LABELS` 里。两版各有一套，改哪版就改哪个文件。

**中文版**（`next_train_cn.js`）：

```js
const LABELS = {
    title:       { zh: "下班車",       en: "Next Train" },
    type:        { zh: "種別",         en: "Type" },
    destination: { zh: "目的地",       en: "Destination" },
    platform:    { zh: "月台",         en: "Plat." },
    depTime:     { zh: "開出",         en: "Dep. Time" },
    arrTime:     { zh: "到達",         en: "Arr. Time" },
    stoppingAt:  { zh: "停靠站",       en: "Stopping at" },
    secondTrain: { zh: "第二班",       en: "Second train" },
    thirdTrain:  { zh: "第三班",       en: "Third train" },
    noService:   { zh: "暫無列車資訊", en: "No train information" }
};
```

**日文版**（`next_train_ja.js`）：

```js
const LABELS = {
    title:       { zh: "先発",         en: "Next Train" },
    type:        { zh: "種別",         en: "Type" },
    destination: { zh: "行先",         en: "Destination" },
    platform:    { zh: "番線",         en: "Plat." },
    depTime:     { zh: "出発",         en: "Dep. Time" },
    arrTime:     { zh: "到着",         en: "Arr. Time" },
    stoppingAt:  { zh: "停車駅",       en: "Stopping at" },
    secondTrain: { zh: "次発",         en: "Second train" },
    thirdTrain:  { zh: "次々発",       en: "Third train" },
    noService:   { zh: "運行データなし", en: "No train information" }
};
```

把 `en` 设成空字符串 `""` 就只显示中文（或日文）。

### 性能

- 默认纹理是 **1088×608**（`SS = 8`）
- 脚本在**内容没变时会跳过重绘和重传** —— PIDS 大约每秒才变一次
- 动画效果（终点站灯）把相位量化成 **10 档**，纹理每秒重传约 9 次而不是 60 次
- 太重就把 `SS` 降到 4；想更锐利就提到 10 / 12

---

## 文件结构

```
HKL-Split-Flap-Display/
├── pack.mcmeta                          # 资源包声明（1.0.7）
├── pack.png                             # 资源包图标，底部印有 1.0.7 CN/JA
├── preview.png
├── LICENSE                              # MIT
├── NOTICE.md                            # 第三方作品说明
├── README.md (EN)  README_ZH.md  README_JA.md
├── screenshots/ingame.png
└── assets/
    ├── jsblock/
    │   ├── joban_custom_resources.json  # 注册两个预设
    │   ├── scripts/
    │   │   ├── next_train_cn.js         # 中文版渲染逻辑
    │   │   └── next_train_ja.js         # 日本語版渲染逻辑
    │   └── textures/pids/
    │       ├── next_train_cn/thumbnail.png
    │       └── next_train_ja/thumbnail.png
    └── minecraft/
        ├── sounds.json                  # 注册翻牌音效
        └── sounds/sc3818/split_flap_pre.ogg
```

---

## 二次开发：JCM 的 Rhino 有五个坑

脚本跑在 JCM 内嵌的 **Rhino 1.9.1** 引擎上，和浏览器 / Node 的 JavaScript 有几处不同。
改之前先读这些：

### 1. 循环体里不要用 `const`

Rhino 把块级 `const` 当成**函数级**，而且**不会**在每次迭代时重新初始化。
`for` 循环里的 `const` 会静默地保留第一次迭代的值：

```js
// ✗ splitRuns("Next Train") 会返回 "NNNNNNNNNN"
for (var i = 0; i < s.length; i++) { const c = s.charAt(i); ... }

// ✓ 用 var
for (var i = 0; i < s.length; i++) { var c = s.charAt(i); ... }
```

这就是为什么**本包每个函数体都用 `var`**（顶层配置仍然用 `const`）。

### 2. 同一个函数里不能重名

Rhino 对块级 `let` / `const` 做的是**函数级**查重。
在 `if` / `else` 两个分支里都声明 `const x` 会直接报错
`变量 "x" 的重定义或冲突`。请用不同的名字。

### 3. 不要用 `new Color(r, g, b)`

`java.awt.Color` 同时有 `Color(int,int,int)` 和 `Color(float,float,float)` 两个重载，
Rhino 会选**float**那个 → `IllegalArgumentException`。用单参形式：

```js
new Color((r << 16) | (g << 8) | b)   // ✓
```

`Font.deriveFont(int style)` 和 `deriveFont(float size)` 也有同样的歧义 ——
**永远用两参形式** `deriveFont(style, size)`。

### 4. 不要用 `Font.deriveFont(ITALIC)` 做斜体

JCM 的 `Resources.getSystemFont()` 返回的是 `Font.createFont` 加载的字体，
不在系统字体注册表里，所以 `deriveFont(ITALIC)` 不可靠。
本包用 `g.shear(-0.21, 0)` 加 x 补偿来实现斜体。

### 5. 音效坐标是【相对】的

`PIDSScriptContext.getSoundManager()` 的文档写着
「**The base position are set to the block's position**」，
而 `playSound(id, pos, ...)` 的 `pos` 参数是**相对这个基准位置**的。
所以应该传**零向量** `new Vector3f(0, 0, 0)`（即声音就在方块处）。
传 `pids.blockPos()` 这样的绝对坐标会把声源放到两倍坐标处 —— 完全听不见。

### 出错时会显示什么

脚本崩溃不会黑屏，而是渲染出 `PIDS script error` 加错误信息，
所以在游戏里能直接读到问题。

---

## 怎么验证的

每处改动都过了这几层：

| 层 | 检查内容 |
| --- | --- |
| 结构 | `pack.mcmeta` / 预设 JSON / 脚本路径一致；括号平衡 |
| 静态 | 无 `const`/`let` 遮蔽、无多参 `Color`、无单参 `deriveFont` |
| **真实 Rhino** | `create`/`render`/`dispose` 在真实 Rhino 1.9.1 + 真实 `java.awt` 上编译并执行 |
| 边界 | 无到站数据、无路线数据、LCD 133×72、PIDS 1A 90×46、单车、40×20 小尺寸、272×152 大尺寸 |
| 行为 | 车种解析、线路缓存、翻牌方向、当前站标记、翻牌音效、多线路选图 |
| 渲染 | 逐帧模拟渲染，禁止出现错误屏 |

翻牌动画、终点站灯这类动态效果是**逐像素验证**的，不靠肉眼：

- 翻牌：「翻牌落地前下半瓣必须纹丝不动」有断言测试
- 终点站灯：逐相位取样证明「半径恒定、只有颜色在灰↔白之间变」
- 线路图：8 个回归用例断言精确的站数 / 白灯 / 灰点数，含
  「一个 PIDS 两条线路」「快车停同站不同月台」「并行线盖住第一班停站」

---

## 贡献者

- **ChihayaAnonQWQ** —— 项目发起、中文版渲染脚本、版面标定、打包与发布
- **SC3818** —— **日本語版**脚本、**翻牌音效**、**车厢数显示**功能、**翻牌动画优化**

### 人工智能生成技术声明

本项目在开发过程中**使用了人工智能辅助生成技术**：部分渲染脚本的实现、
版面数值标定、以及验证工具由 AI 辅助起草，随后经人工审查，并在真实的
Rhino 引擎和游戏内反复测试后才纳入发布版本。

AI 不是著作权人 —— 版权归属见下方许可条款。

## 许可

[MIT](LICENSE) —— `Copyright (c) 2026 ChihayaAnonQWQ and SC3818`

> 版面设计参考自 MTR 官方服务器上 Forest_E233 修建的花越线翻牌显示器，
> 仅供学习与个人使用。MTR 与 Joban Client Mod 的版权归其各自作者所有。
>
> 详见 [NOTICE.md](NOTICE.md)（第三方作品说明）。
