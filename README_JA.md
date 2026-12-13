# HKL Split-Flap Display

[English](README.md) | [中文](README_ZH.md) | **日本語**

[![Release](https://img.shields.io/github/v/release/ChihayaAnonQWQ/HKL-Split-Flap-Display?label=download)](https://github.com/ChihayaAnonQWQ/HKL-Split-Flap-Display/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Minecraft](https://img.shields.io/badge/Minecraft-1.19.4%20--%201.21-62b47a.svg)](#動作環境)
[![MTR](https://img.shields.io/badge/MTR-4.x-e2231a.svg)](#動作環境)
[![Modrinth](https://img.shields.io/badge/Modrinth-HKL%20Split--Flap%20Display-00AF5C.svg)](https://modrinth.com/resourcepack/hkl-split-flap-display)

JCM（Joban Client Mod）対応の反転フラップ式案内表示機風 MTR PIDS リソースパックです。
MTR 公式サーバー（Let's Play Server）の**花越線（Hana-Koshi Line）**にある
反転フラップ式案内表示機を再現しています。

**1 つのパックに 2 言語版を収録。** JCM の PIDS 設定から
**HKL Split-Flap Display Chinese Version** と **HKL Split-Flap Display Japanese Version**
を選べます。両者は機能が同一です —— フラップアニメーション、フラップ音、車両数表示、
急行/各停の判定はすべて同じで、画面の文字言語だけが異なります。
日本語版は **SC3818** が制作しました。

![ゲーム内スクリーンショット](https://cdn.modrinth.com/data/cached_images/2952a738036383e21ab07bcdb4b756a363791473.png)

---

## 起源 & クレジット

本パックは、**MTR 公式サーバー（MTR Let's Play）** において **Forest_E233** 氏が建設した
**花越線** のホーム上にある反転フラップ式案内表示機を再現したものです。

- サーバー紹介: <https://wiki.minecrafttransitrailway.com/zh:mtr_letsplay:start>
- オリジナル画面は **3:2**
- Joban Client Mod の PIDS キャンバスは **2:1**（136 × 76 デザイン単位）

> **アスペクト比が異なるため、レイアウトには若干の差異があります。**
> 2:1 のキャンバスに合わせて要素を再配置する必要があり、本パックでは
> フォントサイズ・行の高さ・ベースライン・バッジ幅などを参考画像と
> 1 項目ずつ突き合わせて調整し、2:1 の描画が 3:2 のオリジナルに
> できるだけ近くなるようにしています。

MTR および Joban Client Mod はそれぞれの作者の著作物です。
本プロジェクトはどちらとも提携関係にありません。

---

## 導入

1. [**Releases**](https://github.com/ChihayaAnonQWQ/HKL-Split-Flap-Display/releases/latest)
   または [**Modrinth**](https://modrinth.com/resourcepack/hkl-split-flap-display)
   から `HKL-Split-Flap-Display.zip` をダウンロードし、
   `.minecraft/resourcepacks/` フォルダに入れます
   （**解凍しないでください**。zip が別フォルダ内に入らないようご注意ください）
2. 設定 → リソースパック から有効化します
3. JCM PIDS ブロックを設置し、MTR のブラシで右クリック、
   **Custom PIDS Option** から次のどちらかを選択します：

   | プリセット | 表示言語 |
   | --- | --- |
   | **HKL Split-Flap Display Chinese Version** | 中国語 |
   | **HKL Split-Flap Display Japanese Version** | 日本語 |

   2 つは機能が同一です。画面の文字言語だけが異なります。
4. スクリプト設定を編集した後は **F3 + T** で再読み込みしてください

### 対応ブロック

**JCM の PIDS ブロック**のみ対応しています：

`jsblock:rv_pids`、`rv_pids_sil_1`、`rv_pids_sil_2`、`lcd_pids`、`pids_projector`、`pids_1a`

> **MTR 標準の `mtr:pids_1` … `pids_4` では動作しません** ——
> これらのブロックはスクリプトプリセットに対応していません。

## 動作環境

| MOD | バージョン |
| --- | --- |
| Minecraft | 1.19.4 – 1.21 |
| Minecraft Transit Railway (MTR) | 4.x |
| Joban Client Mod (JCM) | 2.x |

---

## 表示内容

| 区域 | 内容 |
| --- | --- |
| **タイトル** | 先発 Next Train（中国語版は 下班車 Next Train） |
| **種別 Type** | 種別バッジ（中日併記）、種別ごとに配色 |
| **行先 Destination** | 終着駅名（併記）、MTR の路線データから取得 |
| **両数** | 日本語版 `4両`、中国語版 `4节`。`arrival.carCount()` から取得。**中国語版は既定で非表示**（`CARS=1` で表示）|
| **番線 Plat.** | のりば番号の円、MTR の路線色で着色 |
| **出発 Dep. Time** | しきい値以内はカウントダウン `N 分`、超えると実時刻 `xx:xx` |
| **停車駅 Stopping at** | 路線全体の図：灰点＝通過、白点＝停車、終点は呼吸ライト、現在駅は大きい点 |
| **次発 / 次々発** | 後続の 2 本 |

### 反転フラップ式のディテール

参考元が反転フラップ式案内表示機のため、本パックはその視覚的特徴を再現しています：

- **中央の継ぎ目** —— 各セルの中央を通る細い暗色の横線
  （参考画像の `00:18` の数字から 1 ピクセルずつ測定）
- **フラップアニメーション** —— 内容が変わるとき、上側のフラップが落ち、
  **下側はまったく動かない**。実際の反転フラップ機構と同じ挙動
- **フラップ音** —— めくれるたびに「カチッ」という音。距離減衰と全体レート制限つき

---

## 実行時パラメータ（スクリプト編集不要）

PIDS ブロックの**カスタムメッセージ**にパラメータを書けます：

| パラメータ | 効果 | 例 |
| --- | --- | --- |
| `MINUTES=N` | 残りが N 分**未満**のとき分カウントダウンを表示（N 分に達すると実時刻）。既定値 `3` なので `2 分` が最大 | `MINUTES=5` |
| `TIME=DEP` | **出発時刻**を基準にする（既定） | `TIME=DEP` |
| `TIME=ARR` | **到着時刻**を基準にする。列見出しが **到着 Arr. Time** に変わります | `TIME=ARR` |
| `SECS=1` | 残り **59 秒以下**で分と同じ書式の秒表示（`59 秒 / sec`）にする。`0 分` ではなくなる。60 秒は `1 分` のまま（既定は無効）| `SECS=1` |
| `ANYCOLOR=0` | ベース路線を**同色のみ**に限定する（既定 `1` は跨色借用を許可） | `ANYCOLOR=0` |
| `CARS=1` | 車両数（`4节` / `4両`）を表示。**中国語版は既定で非表示**（オリジナルの PIDS にこの枠がないため）、日本語版は既定で表示 | `CARS=1` |

複数のパラメータは空白またはカンマで区切ります：

```
MINUTES=5 TIME=ARR SECS=1 ANYCOLOR=0 CARS=1
```

未記入の場合はスクリプト冒頭の既定値
（`COUNTDOWN_WITHIN_MINUTES = 3`、`TIME_SOURCE = "departure"`）が使われます。

> 列見出しは時間基準に自動で追従するため、ラベルと値は常に一致します：
> 出発なら `出発 Dep. Time`、到着なら `到着 Arr. Time`。

---

## 路線番号 / 種別の指定

バッジの文字と色は、スクリプト冒頭の `SERVICE_OVERRIDE` テーブルから取得します
（`assets/jsblock/scripts/next_train_ja.js` または `next_train_cn.js`）。

### 日本語版 —— 12 種別

| 種別 | 日本語 | English | バッジ色 | 推奨される路線番号 | マッチするキーワード | `order` |
| --- | --- | --- | --- | --- | --- | --- |
| 快特 | 快特 | Limited Express | `#166638` 深緑 | `快特\|Limited Express` | `快特` `快速特急` `Rapid Limited Express` `Rapid Ltd. Exp.` | 12 |
| 通特 | 通特 | Com-Ltd. Express | `#E67E22` 橙 | `通特\|Com-Ltd. Express` | `通勤特急` `通勤特別急行` `Commuter Limited Express` `Com. Ltd. Exp.` | 11 |
| 特急 | 特急 | Limited Express | `#D32F2F` 赤 | `特急\|Limited Express` | `特急` `特別急行` `Limited Express` `Ltd. Exp.` | 10 |
| 快急 | 快急 | Rapid Express | `#E67E22` 橙 | `快急\|Rapid Express` | `快速急行` `快急` `Rapid Express` `Rapid Exp.` | 9 |
| 通急 | 通急 | Com. Express | `#166638` 深緑 | `通急\|Com. Express` | `通勤急行` `通急` `Commuter Express` `Com. Exp.` | 8 |
| 急行 | 急行 | Express | `#166638` 深緑 | `急行\|Express` | `急行` `Ex.press` `Express` `Exp.` | 7 |
| 準急 | 準急 | Semi Express | `#27AE60` 緑 | `準急\|Semi Express` | `準急` `准急` `Semi Express` | 6 |
| 通特 | 通特 | Com-Spec.Rapid | `#453EA5` 紫 | `通特\|Com-Spec.Rapid` | `通勤特別快速` `Commuter Special Rapid` `Com.Spec. Rapid` | 5 |
| 特快 | 特快 | Special Rapid | `#453EA5` 紫 | `特快\|Special Rapid` | `特別快速` `特快` `Special Rapid` `Spec. Rapid` | 4 |
| 通快 | 通快 | Com. Rapid | `#215DB3` 青 | `通快\|Com. Rapid` | `通勤快速` `通快` `Commuter Rapid` `Com. Rapid` | 3 |
| 快速 | 快速 | Rapid | `#215DB3` 青 | `快速\|Rapid` | `快速` `Rapid Service` `Rapid` | 2 |
| 各停 | 各停 | Local | `#3C3C3C` 灰 | `各停\|Local` | `各停` `各駅停車` `普通` `Local` | 1 |

各項目は日本語表記（`快速特急`、`通勤特急`、`特別急行`、`特別快速`、`通勤快速`、
`各駅停車` …）にもマッチします。完全なキーワード一覧はスクリプトを参照してください。

### 中国語版 —— 12 種別

| 種別 | 中国語 | English | バッジ色 | 推奨される路線番号 | マッチするキーワード | `order` |
| --- | --- | --- | --- | --- | --- | --- |
| 快特 | 快特 | Rapid Ltd. Exp. | `#166638` 深緑 | `快特\|Rapid Ltd. Exp.` | `快特` `快速特急` `Rapid Limited Express` `Rapid Ltd. Exp.` | 12 |
| 通特 | 通特 | Com. Ltd. Exp. | `#E67E22` 橙 | `通特\|Com. Ltd. Exp.` | `通勤特急` `通勤特別急行` `通勤特别急行` `Commuter Limited Express` … | 11 |
| 特急 | 特急 | Limited Express | `#D32F2F` 赤 | `特急\|Limited Express` | `特急` `特別急行` `特别急行` `Limited Express` … | 10 |
| 快急 | 快急 | Rapid Express | `#E67E22` 橙 | `快急\|Rapid Express` | `快急` `快速急行` `Rapid Express` `Rapid Exp.` | 9 |
| 通急 | 通急 | Com. Express | `#166638` 深緑 | `通急\|Com. Express` | `通急` `通勤急行` `Commuter Express` `Com. Exp.` | 8 |
| 急行 | 急行 | Express | `#166638` 深緑 | `急行\|Express` | `急行` `Ex.press` `Express` `Exp.` | 7 |
| 準急 | 準急 | Semi Express | `#27AE60` 緑 | `準急\|Semi Express` | `準急` `准急` `Semi Exp.` `Semi-Exp.` … | 6 |
| 通特 | 通特 | Com. Spec. Rapid | `#453EA5` 紫 | `通特\|Com. Spec. Rapid` | `通特快` `通勤特別快速` `通勤特别快速` `Commuter Special Rapid` … | 5 |
| 特快 | 特快 | Special Rapid | `#453EA5` 紫 | `特快\|Special Rapid` | `特快` `特別快速` `特别快速` `Special Rapid` … | 4 |
| 通快 | 通快 | Com. Rapid | `#215DB3` 青 | `通快\|Com. Rapid` | `通快` `通勤快速` `Commuter Rapid` `Com.Rapid` … | 3 |
| 快速 | 快速 | Rapid | `#215DB3` 青 | `快速\|Rapid` | `快速` `Rapid Service` `Rapid` | 2 |
| 各停 | 各停 | Local | `#3C3C3C` 灰 | `各停\|Local` | `各停` `各站停车` `各站停車` `各站` … | 1 |

### Route の **NUMBER** に入力

**種別は MTR の「路線番号（Route Number）」からのみ読み取ります。**
上表の値は**路線番号**の欄に入れてください。路線**名**に何を書いても影響しません
（`test`、空欄、何でも可）。

- 路線番号が**空**の場合は路線名にフォールバックするので、バッジが空になることはありません
- `||` 以降の注記も番号内で使えます → `花越線|Hana-Koshi Line||特急|Spec. Rapid`
- **方向を示す語は自動的に無視されます** → `快速|Rapid||上り` でも「快速 Rapid」と表示
  （PIDS において方向は意味を持ちません。どのホームかで既に決まっています）

> 以前のバージョンには「名前と番号のどちらがより種別らしいか」を自動判定する
> 処理がありましたが、削除しました。現在は路線番号が唯一の情報源なので、
> 名前に関係ない語が含まれていても誤動作しません。

### 種別を追加する

`order` フィールドは、表示が循環する際の順序を決めます。
`const SERVICE_OVERRIDE = []` に次の形式で項目を追加してください：

```js
{
    name: ["<マッチ語>", "<別のマッチ語>"],
    color: "<バッジ色 HEX、# なし>",
    order: <正の整数、連番>,
    zh: "<画面に表示する中国語>",
    en: "<画面に表示する英語>"
}
```

既定の順序（**両版共通**、`order` 1–12）：

各停 → 快速 → 通快 → 特快 → 通特快 → 準急 → 急行 → 通急 → 快急 → 特急 → 通特 → 快特

> 1（各停）から 12（快特）へ、種別が速いほど `order` が大きくなります。

> **既存の種別の間に新しい種別を挿入する場合**は、
> それ以降のすべての `order` を振り直して、連番と重複のない状態を保ってください。

---

### MTR で急行サービスを設定する方法

MTR には**「各停 / 急行」という概念がありません**。
急行は単に**停車駅リストの異なる別の路線**です：

1. 「快速」用に別の路線を作成する
2. **停車するホームだけを追加する** —— 追加しなかったホームは通過駅になります
3. 通過した駅は路線図上で**灰点**として表示されます

| 路線 | ホーム数 | 路線図 |
| --- | --- | --- |
| 各停 Local | 全 11 駅 | すべての点が白く点灯 |
| 快速 Rapid | 7 駅のみ | 通過した 4 駅が灰点 |
| 特急 Spec. press | 3 駅のみ | 通過した 8 駅が灰点 |

> 灰点か白点かは、その路線のホームリストだけで**完全に**決まります。
> **スクリプトの変更は不要です。**

路線図のベース路線は**駅**（ホームではなく）で判定するため、急行が同じ駅の
別ホームに停車しても路線全体を描けます。

ベース路線は先発列車と**同じ色**のものが優先され、同色が見つからないときだけ
色の異なる路線へフォールバックします
（`LINE_FALLBACK_ANY_COLOR = true`、既定値）。このフォールバックの代償として、
先発列車の停車駅を覆う並行路線が「この路線の各停」とみなされる可能性があります。

> カスタムメッセージに `ANYCOLOR=0` と書くと**同色のみ**に限定でき、
> 並行路線の誤認は起きません。代わりに、各停と急行に異なる色を設定している場合、
> 急行の画面には自列車の停車駅しか描かれなくなります。
> 定数 `LINE_FALLBACK_ANY_COLOR` を `false` にすればパック全体の既定値も変えられます。
> サーバーの配色方針に合わせて選んでください。

---

## カスタマイズ

調整可能な項目はすべてスクリプト冒頭にあります：

| 設定 | 用途 | 既定値 |
| --- | --- | --- |
| `SS` | スーパーサンプリング倍率 | `8` → 1088×608 テクスチャ |
| `C_*` | 配色パレット全体 | スクリプト参照 |
| `SERVICE_OVERRIDE` | 種別マッピングテーブル（上記） | 両版とも 12 項目 |
| `SERVICE_IGNORE_EXTRA` | 無視する方向語 | 上り/下り/東行/… |
| `BADGE_*` | バッジ幅、フォントサイズ、折り返し | スクリプト参照 |
| `LABELS` | 画面に固定表示される全文字列 | 下記参照 |
| `COUNTDOWN_WITHIN_MINUTES` | カウントダウン / 実時刻のしきい値 | `3` |
| `TIME_SOURCE` | 出発時刻か到着時刻か | `"departure"` |
| `TIME_SECONDS_BELOW_MINUTE` | 1 分未満で秒表示するか | `false` |
| `SEAM_*` | フラップの継ぎ目 | 有効 |
| `FLIP_*` | フラップアニメーションの長さ | `280` ミリ秒 |
| `FLIP_ROWS_SYNC` | **全行を同時に**フラップ。`false` にすると1行ずつ500ミリ秒間隔 | `true` |
| `FLIP_SOUND` | フラップ音のアセット | `minecraft:njr.split_flap` |
| `TERMINAL_LED_*` | 終点の呼吸ライト | 有効 |
| `STOP_BLINK_*` | 停車駅の点滅 | 無効 |
| `CURRENT_STATION_MARK` | 現在駅に大きい点を描く | `true` |
| `BAR_COLOR_FROM` / `PLATFORM_COLOR_FROM` | 路線バー / 番線円の色の出所 | `"route"` |
| `LINE_FALLBACK_ANY_COLOR` | 色の異なる路線のベース流用を許可（`ANYCOLOR=0` で上書き可） | `true` |
| `L` | レイアウトの幾何情報全体 | スクリプト参照 |
| `F_CJK` / `F_LATIN` / `F_MONO` | フォントファミリ | Noto Sans CJK TC Medium / Noto Sans SemiBold / Monospaced |

### 画面に固定された文字列

タイトル、列見出し、次発/次々発のラベルはすべて `LABELS` にあります。
両版がそれぞれ持っているので、使う版のファイルを編集してください。

**中国語版**（`next_train_cn.js`）：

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

**日本語版**（`next_train_ja.js`）：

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

`en` を空文字 `""` にすると中国語（または日本語）のみ表示になります。

### パフォーマンス

- 既定のテクスチャは **1088×608**（`SS = 8`）
- 内容が変わらないときは**再描画と再アップロードをスキップ**します ——
  PIDS はおよそ 1 秒に 1 回しか変化しません
- アニメーション効果（終点ライト）は位相を **10 段階**に量子化しているため、
  テクスチャの再アップロードは毎秒 60 回ではなく約 9 回です
- 重い場合は `SS` を 4 に下げてください。よりシャープにしたい場合は 10 / 12 に上げてください

---

## ファイル構成

```
HKL-Split-Flap-Display/
├── pack.mcmeta                          # パック宣言（1.0.7）
├── pack.png                             # パックアイコン、下部に 1.0.7 CN/JA
├── preview.png
├── LICENSE                              # MIT
├── NOTICE.md                            # 第三者帰属表示
├── README.md (EN)  README_ZH.md  README_JA.md
├── screenshots/ingame.png
└── assets/
    ├── jsblock/
    │   ├── joban_custom_resources.json  # 両プリセットを登録
    │   ├── scripts/
    │   │   ├── next_train_cn.js         # 中国語版レンダラー
    │   │   └── next_train_ja.js         # 日本語版レンダラー
    │   └── textures/pids/
    │       ├── next_train_cn/thumbnail.png
    │       └── next_train_ja/thumbnail.png
    └── minecraft/
        ├── sounds.json                  # フラップ音を登録
        └── sounds/sc3818/split_flap_pre.ogg
```

---

## 開発時の注意点：JCM における Rhino の落とし穴 5 選

スクリプトは JCM に内蔵された **Rhino 1.9.1** エンジン上で動作し、
ブラウザや Node の JavaScript とはいくつか異なります。編集前に必ずお読みください：

### 1. ループ内で `const` を使用しない

Rhino はブロックレベルの `const` を**関数スコープ**として扱い、
各イテレーションで**再初期化しません**。`for` ループ内の `const` は
最初のイテレーションの値を黙って保持し続けます：

```js
// ✗ splitRuns("Next Train") は "NNNNNNNNNN" を返す
for (var i = 0; i < s.length; i++) { const c = s.charAt(i); ... }

// ✓ var を使う
for (var i = 0; i < s.length; i++) { var c = s.charAt(i); ... }
```

本パックの**すべての関数本体が `var` を使っている**のはこのためです
（トップレベルの設定は `const` のままです）。

### 2. 1 つの関数内で名前を重複させない

Rhino はブロックレベルの `let` / `const` に対して**関数レベル**の重複チェックを行います。
`if` / `else` の両方の分岐で `const x` を宣言すると、
`変数 "x" の再定義または競合` で即座に失敗します。別々の名前を使用してください。

### 3. `new Color(r, g, b)` は使用しない

`java.awt.Color` には `Color(int,int,int)` と `Color(float,float,float)` の
両方のオーバーロードがあり、Rhino は **float** 版を選んでしまい
`IllegalArgumentException` になります。単一引数の形式を使用してください：

```js
new Color((r << 16) | (g << 8) | b)   // ✓
```

`Font.deriveFont(int style)` と `deriveFont(float size)` にも同じ曖昧さがあります ——
**必ず 2 引数形式** `deriveFont(style, size)` を使用してください。

### 4. イタリック体（斜体）の表現に `Font.deriveFont(ITALIC)` を使用しない

JCM の `Resources.getSystemFont()` は `Font.createFont` で読み込まれたフォントを返し、
システムフォントレジストリに登録されていないため、`deriveFont(ITALIC)` は信頼できません。
本パックでは `g.shear(-0.21, 0)` と x 補正でイタリック体を実装しています。

### 5. 音の座標は**相対的**です

`PIDSScriptContext.getSoundManager()` のドキュメントには
「**The base position are set to the block's position**」と書かれており、
`playSound(id, pos, ...)` の `pos` 引数は**その基準位置からの相対座標**です。
したがって**ゼロベクトル** `new Vector3f(0, 0, 0)`（ブロックの位置で鳴らす）を
渡してください。`pids.blockPos()` のような絶対座標を渡すと、
音源が 2 倍の座標に置かれ、まったく聞こえなくなります。

### エラー発生時の挙動

スクリプトがクラッシュしても黒画面にはならず、`PIDS script error` と
エラーメッセージが描画されるので、ゲーム内で問題を確認できます。

---

## 検証方法

すべての変更は次の各層を通過しています：

| 層 | 検査内容 |
| --- | --- |
| 構造 | `pack.mcmeta` / プリセット JSON / スクリプトパスの一致、括弧の対応 |
| 静的 | `const`/`let` の遮蔽なし、多引数 `Color` なし、単引数 `deriveFont` なし |
| **実 Rhino** | `create`/`render`/`dispose` を実際の Rhino 1.9.1 + 実 `java.awt` でコンパイル・実行 |
| 境界 | 到着データなし、路線データなし、LCD 133×72、PIDS 1A 90×46、単行、40×20 小、272×152 大 |
| 挙動 | 種別解析、路線キャッシュ、フラップ方向、現在駅マーカー、フラップ音、複数路線の選択 |
| 描画 | フレーム単位のシミュレーション描画、エラー画面の禁止 |

フラップアニメーションや終点ライトといった動的挙動は、目視ではなく
**ピクセル単位で検証**しています：

- フラップ：「フラップが着地するまで下側はまったく動かない」ことをアサーションで保証
- 終点ライト：位相ごとのサンプリングで「半径は一定、色だけが灰↔白で変化」を証明
- 路線図：8 つの回帰ケースで駅数 / 白点 / 灰点の正確な数をアサート。
  「1 つの PIDS に 2 路線」「急行が同じ駅の別ホームに停車」
  「並行路線が先発列車の停車駅を覆う」を含む

---

## 制作

- **ChihayaAnonQWQ** —— プロジェクト発起、中国語版スクリプト、レイアウト調整、パッケージングとリリース
- **SC3818** —— **日本語版**スクリプト、**フラップ音**、**車両数表示**機能、**フラップアニメーションの改善**

### 人工知能生成技術の使用について

本プロジェクトの開発では**人工知能による支援を使用しています**：レンダラー実装の
一部、レイアウトの数値調整、検証ツールは AI の支援を受けて起草し、その後
人手によるレビューと、実際の Rhino エンジンおよびゲーム内でのテストを経て
リリースに含めています。

AI は著作権者ではありません。著作権の帰属は下記のライセンス条項をご覧ください。

## ライセンス

[MIT](LICENSE) —— `Copyright (c) 2026 ChihayaAnonQWQ and SC3818`

> レイアウトデザインは、MTR 公式サーバーにおいて Forest_E233 氏が建設した
> 花越線の反転フラップ式案内表示機を参考にしており、学習および個人利用のためのものです。
> MTR および Joban Client Mod の著作権はそれぞれの作者に帰属します。
>
> 詳細は [NOTICE.md](NOTICE.md)（第三者帰属表示）をご覧ください。
