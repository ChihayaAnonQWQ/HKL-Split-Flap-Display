# HKL Split-Flap Display

**English** | [中文](README_ZH.md) | [日本語](README_JA.md)

[![Release](https://img.shields.io/github/v/release/ChihayaAnonQWQ/HKL-Split-Flap-Display?label=download)](https://github.com/ChihayaAnonQWQ/HKL-Split-Flap-Display/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Minecraft](https://img.shields.io/badge/Minecraft-1.19.4%20--%201.21-62b47a.svg)](#requirements)
[![MTR](https://img.shields.io/badge/MTR-4.x-e2231a.svg)](#requirements)
[![Modrinth](https://img.shields.io/badge/Modrinth-HKL%20Split--Flap%20Display-00AF5C.svg)](https://modrinth.com/resourcepack/hkl-split-flap-display)

A split-flap-display style MTR PIDS resource pack for JCM (Joban Client Mod) — a recreation of the
flip display on the **Hana-Koshi Line** on the Let's Play Server.

**One pack, two languages.** The JCM preset picker offers
**HKL Split-Flap Display Chinese Version** and **HKL Split-Flap Display Japanese Version**.
Both are feature-identical — flip animation, flip sound, car-count display and express/local
detection — only the wording on screen differs. The Japanese build is by **SC3818**.

![In-Game Screenshot](https://cdn.modrinth.com/data/cached_images/2952a738036383e21ab07bcdb4b756a363791473.png)

---

## Origin & Credits

This pack recreates the split-flap display found on the **Hana-Koshi Line (花越线)** platforms,
built by **Forest_E233** on the **MTR Let's Play Server**.

- Server wiki: <https://wiki.minecrafttransitrailway.com/zh:mtr_letsplay:start>
- The original screen is **3:2**
- Joban Client Mod's PIDS canvas is **2:1** (136 × 76 design units)

> **Because of the different aspect ratio, the layout differs slightly.**
> Elements had to be re-arranged for the 2:1 canvas; font sizes, row heights,
> baselines and badge widths in this pack were calibrated item by item against
> reference screenshots so that the 2:1 rendering stays as close as possible to
> the 3:2 original.

MTR and Joban Client Mod are the work of their respective authors.
This project is not affiliated with either of them.

---

## Installation

1. Download `HKL-Split-Flap-Display.zip` from
   [**Releases**](https://github.com/ChihayaAnonQWQ/HKL-Split-Flap-Display/releases/latest)
   or [**Modrinth**](https://modrinth.com/resourcepack/hkl-split-flap-display)
   and drop it into `.minecraft/resourcepacks/`
   (**do not unzip**, and do not leave an extra folder level inside)
2. Enable it in **Options → Resource Packs**
3. Place a JCM PIDS block, right-click it, and under **Custom PIDS Option** pick one of
   the two presets:

   | Preset | On-screen language |
   | --- | --- |
   | **HKL Split-Flap Display Chinese Version** | Chinese |
   | **HKL Split-Flap Display Japanese Version** | Japanese |

   Both behave identically; only the wording on screen differs.
4. After editing script settings, press **F3 + T** to reload the pack

### Supported blocks

Only **JCM's PIDS blocks** are supported:

`jsblock:rv_pids`, `rv_pids_sil_1`, `rv_pids_sil_2`, `lcd_pids`, `pids_projector`, `pids_1a`

> **MTR's built-in `mtr:pids_1` … `pids_4` will NOT work** — those blocks don't
> support scripted presets.

## Requirements

| Mod | Version |
| --- | --- |
| Minecraft | 1.19.4 – 1.21 |
| Minecraft Transit Railway (MTR) | 4.x |
| Joban Client Mod (JCM) | 2.x |

---

## What it displays

| Area | Content |
| --- | --- |
| **Title** | 下班車 Next Train / 先発 Next Train |
| **種別 Type** | Service-type badge (Chinese + English), colour-coded per service |
| **目的地 Destination** | Terminus name (bilingual), taken from MTR route data |
| **Car count** | `4节` on the Chinese build, `4両` on the Japanese build, from `arrival.carCount()`. **Hidden by default on the Chinese build** (`CARS=1` to show) |
| **月台 Plat.** | Platform-number circle, tinted with the MTR route colour |
| **開出 Dep. Time** | Countdown `N 分鐘` within the threshold, real-world clock `xx:xx` beyond it |
| **停靠站 Stopping at** | Full line diagram: grey dot = not served, lit white = served, breathing light on the terminus, large dot on the current station |
| **第二班 / 第三班** | The next two trains |

### Split-flap details

The reference is a split-flap display, so this pack reproduces its visual traits:

- **Centre seam** — a thin dark horizontal line through the middle of every cell
  (measured pixel by pixel from the `00:18` digits in the reference)
- **Flip animation** — when the content changes, the top flap falls while the
  bottom half **stays put**, exactly like a real split-flap unit
- **Flip sound** — a "clack" on each flip, positionally attenuated and globally rate-limited

---

## Runtime parameters (no script editing)

Write parameters into the PIDS block's **Custom Message**:

| Parameter | Effect | Example |
| --- | --- | --- |
| `MINUTES=N` | Show the countdown while **less than** N minutes remain; at N minutes it switches to the real-world clock (default `3`, so `2 分鐘` is the highest countdown shown) | `MINUTES=5` |
| `TIME=DEP` | Base the time on the **departure** time (default) | `TIME=DEP` |
| `TIME=ARR` | Base the time on the **arrival** time; the column header switches to **到達 Arr. Time** | `TIME=ARR` |
| `SECS=1` | Count **seconds** from 59 s down, formatted like the minutes (`59 秒 / sec`) instead of showing `0 分鐘`; 60 s still reads `1 分鐘` (off by default) | `SECS=1` |
| `ANYCOLOR=0` | Require the route map's base route to **match the colour** (default `1` allows borrowing) | `ANYCOLOR=0` |
| `CARS=1` | Show the car count (`4节` / `4両`). **Off by default on the Chinese build** — the original PIDS has no such block — and on by default on the Japanese one | `CARS=1` |

Separate several parameters with spaces or commas:

```
MINUTES=5 TIME=ARR SECS=1 ANYCOLOR=0 CARS=1
```

Leave it empty to use the defaults at the top of the script
(`COUNTDOWN_WITHIN_MINUTES = 3`, `TIME_SOURCE = "departure"`).

> The column header follows the time source automatically, so the label and the
> value always agree: `開出 Dep. Time` for departure, `到達 Arr. Time` for arrival.

---

## Route number / service type reference

The badge text and colour come from the `SERVICE_OVERRIDE` table at the top of
`assets/jsblock/scripts/next_train_cn.js` (or `next_train_ja.js`).

### Chinese build — 12 service types

| Type | 中文 | English | Badge colour | Suggested route number | Matched keywords | `order` |
| --- | --- | --- | --- | --- | --- | --- |
| 快特 | 快特 | Rapid Ltd. Exp. | `#166638` dark green | `快特\|Rapid Ltd. Exp.` | `快特` `快速特急` `Rapid Limited Express` `Rapid Ltd. Exp.` | 12 |
| 通特 | 通特 | Com. Ltd. Exp. | `#E67E22` orange | `通特\|Com. Ltd. Exp.` | `通勤特急` `通勤特別急行` `通勤特别急行` `Commuter Limited Express` … | 11 |
| 特急 | 特急 | Limited Express | `#D32F2F` red | `特急\|Limited Express` | `特急` `特別急行` `特别急行` `Limited Express` … | 10 |
| 快急 | 快急 | Rapid Express | `#E67E22` orange | `快急\|Rapid Express` | `快急` `快速急行` `Rapid Express` `Rapid Exp.` | 9 |
| 通急 | 通急 | Com. Express | `#166638` dark green | `通急\|Com. Express` | `通急` `通勤急行` `Commuter Express` `Com. Exp.` | 8 |
| 急行 | 急行 | Express | `#166638` dark green | `急行\|Express` | `急行` `Ex.press` `Express` `Exp.` | 7 |
| 準急 | 準急 | Semi Express | `#27AE60` green | `準急\|Semi Express` | `準急` `准急` `Semi Exp.` `Semi-Exp.` … | 6 |
| 通特 | 通特 | Com. Spec. Rapid | `#453EA5` purple | `通特\|Com. Spec. Rapid` | `通特快` `通勤特別快速` `通勤特别快速` `Commuter Special Rapid` … | 5 |
| 特快 | 特快 | Special Rapid | `#453EA5` purple | `特快\|Special Rapid` | `特快` `特別快速` `特别快速` `Special Rapid` … | 4 |
| 通快 | 通快 | Com. Rapid | `#215DB3` blue | `通快\|Com. Rapid` | `通快` `通勤快速` `Commuter Rapid` `Com.Rapid` … | 3 |
| 快速 | 快速 | Rapid | `#215DB3` blue | `快速\|Rapid` | `快速` `Rapid Service` `Rapid` | 2 |
| 各停 | 各停 | Local | `#3C3C3C` grey | `各停\|Local` | `各停` `各站停车` `各站停車` `各站` … | 1 |

### Japanese build — 12 service types

| Type | 日本語 | English | Badge colour | Suggested route number | Matched keywords | `order` |
| --- | --- | --- | --- | --- | --- | --- |
| 快特 | 快特 | Limited Express | `#166638` dark green | `快特\|Limited Express` | `快特` `快速特急` `Rapid Limited Express` `Rapid Ltd. Exp.` | 12 |
| 通特 | 通特 | Com-Ltd. Express | `#E67E22` orange | `通特\|Com-Ltd. Express` | `通勤特急` `通勤特別急行` `Commuter Limited Express` `Com. Ltd. Exp.` | 11 |
| 特急 | 特急 | Limited Express | `#D32F2F` red | `特急\|Limited Express` | `特急` `特別急行` `Limited Express` `Ltd. Exp.` | 10 |
| 快急 | 快急 | Rapid Express | `#E67E22` orange | `快急\|Rapid Express` | `快速急行` `快急` `Rapid Express` `Rapid Exp.` | 9 |
| 通急 | 通急 | Com. Express | `#166638` dark green | `通急\|Com. Express` | `通勤急行` `通急` `Commuter Express` `Com. Exp.` | 8 |
| 急行 | 急行 | Express | `#166638` dark green | `急行\|Express` | `急行` `Ex.press` `Express` `Exp.` | 7 |
| 準急 | 準急 | Semi Express | `#27AE60` green | `準急\|Semi Express` | `準急` `准急` `Semi Express` | 6 |
| 通特 | 通特 | Com-Spec.Rapid | `#453EA5` purple | `通特\|Com-Spec.Rapid` | `通勤特別快速` `Commuter Special Rapid` `Com.Spec. Rapid` | 5 |
| 特快 | 特快 | Special Rapid | `#453EA5` purple | `特快\|Special Rapid` | `特別快速` `特快` `Special Rapid` `Spec. Rapid` | 4 |
| 通快 | 通快 | Com. Rapid | `#215DB3` blue | `通快\|Com. Rapid` | `通勤快速` `通快` `Commuter Rapid` `Com. Rapid` | 3 |
| 快速 | 快速 | Rapid | `#215DB3` blue | `快速\|Rapid` | `快速` `Rapid Service` `Rapid` | 2 |
| 各停 | 各停 | Local | `#3C3C3C` grey | `各停\|Local` | `各停` `各駅停車` `普通` `Local` | 1 |

Each entry also matches the Japanese spellings (`快速特急`, `通勤特急`, `特別急行`,
`特別快速`, `通勤快速`, `各駅停車`, …) — see the script for the full keyword lists.

### Put it in the route **number**

**The service type is read from MTR's "route number" only**, so the values above go in
the **Route Number** field. Whatever the route **name** says is irrelevant
(`test`, empty, anything).

- If the route number is **empty**, the script falls back to the route name so the
  badge never goes blank
- A `||` note works inside the number too → `花越线|Hana-Koshi Line||特快|Spec. Rapid`
- **Direction words are ignored automatically** → `快速|Rapid||上行` still shows
  "快速 Rapid" (direction is meaningless on a PIDS: which platform you are on
  already determines it)

> Earlier versions tried to auto-detect whether the name or the number "looked more
> like a service type". That is gone — the route number is now the single source, so
> the behaviour is predictable and can't be thrown off by an unrelated word in the name.

### Add a service type to the flap

The `order` field controls where a type sits in the sequence the display cycles through.
Add an entry to `const SERVICE_OVERRIDE = []` using this shape:

```js
{
    name: ["<match word>", "<another match word>"],
    color: "<HEX badge colour, no #>",
    order: <positive integer, sequential>,
    zh: "<CJK text to display>",
    en: "<English text to display>"
}
```

Default sequence (**identical in both builds**, `order` 1–12):

各停 → 快速 → 通快 → 特快 → 通特快 → 準急 → 急行 → 通急 → 快急 → 特急 → 通特 → 快特

> From 1 (各停 Local) up to 12 (快特 Rapid Ltd. Exp.) — the faster the service,
> the higher the `order`.

> **If you insert a new type between existing ones**, renumber the `order` values of
> everything after it so they stay sequential and unique.

---

### How to set up express services in MTR

MTR has **no concept of "local vs express"**. An express service is simply
**a separate route with a different platform list**:

1. Create a separate route for "Rapid"
2. **Add only the platforms it stops at** — the ones you leave out are passed through
3. Skipped stations show up as **grey dots** on the line diagram

| Route | Platforms | Line diagram |
| --- | --- | --- |
| 各停 Local | all 11 | every dot lit white |
| 快速 Rapid | only 7 | the 4 skipped stations are grey |
| 特急 Spec. press | only 3 | the 8 skipped stations are grey |

> Grey vs. white is determined **entirely** by that route's platform list —
> **no script changes needed**.

The route map picks its base route by **station** (not platform), so an express that
stops at a different platform of the same station still shows the full line.

It **prefers a route of the same colour** as the first train, and only falls back to a
differently-coloured route when none matches
(`LINE_FALLBACK_ANY_COLOR = true`, the default). The trade-off: a parallel line that
happens to cover the first train's stops may be taken as this line's local service.

> Write `ANYCOLOR=0` in the custom message to require a colour match, which stops that
> confusion — at the cost of the express screen showing only its own stops when locals
> and expresses are configured with different colours. The `LINE_FALLBACK_ANY_COLOR`
> constant still sets the pack-wide default. Pick the behaviour that matches how your
> server assigns colours.

---

## Customisation

Every tunable lives at the top of the script:

| Setting | Purpose | Default |
| --- | --- | --- |
| `SS` | Supersampling factor | `8` → 1088×608 texture |
| `C_*` | Full colour palette | see script |
| `SERVICE_OVERRIDE` | Service-type mapping table (see above) | 12 entries (both builds) |
| `SERVICE_IGNORE_EXTRA` | Direction words to ignore | up/down/eastbound/… |
| `BADGE_*` | Badge width, font size, wrapping | see script |
| `LABELS` | Every hard-coded string on screen | see below |
| `COUNTDOWN_WITHIN_MINUTES` | Countdown / clock threshold | `3` |
| `TIME_SOURCE` | Base time on departure or arrival | `"departure"` |
| `TIME_SECONDS_BELOW_MINUTE` | Count seconds under one minute | `false` |
| `SEAM_*` | Split-flap seams | enabled |
| `FLIP_*` | Flip animation duration | `280` ms |
| `FLIP_ROWS_SYNC` | Flip **all rows at once**; `false` flips them one row at a time, 500 ms apart | `true` |
| `FLIP_SOUND` | Flip sound asset | `minecraft:njr.split_flap` |
| `TERMINAL_LED_*` | Terminus breathing light | enabled |
| `STOP_BLINK_*` | Stopping-station blink | disabled |
| `CURRENT_STATION_MARK` | Large dot on the current station | `true` |
| `BAR_COLOR_FROM` / `PLATFORM_COLOR_FROM` | Which colour the line bar / platform circle uses | `"route"` |
| `LINE_FALLBACK_ANY_COLOR` | Allow the route map to borrow a different-coloured route (overridable with `ANYCOLOR=0`) | `true` |
| `L` | The whole layout geometry | see script |
| `F_CJK` / `F_LATIN` / `F_MONO` | Font families | Noto Sans CJK TC Medium / Noto Sans SemiBold / Monospaced |

### Hard-coded strings on screen

Titles, column headers and the second/third-train labels all live in `LABELS`.
Each build ships its own copy — edit the file for the build you use.

**Chinese build** (`next_train_cn.js`):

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

**Japanese build** (`next_train_ja.js`):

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

Set the `en` value to an empty string `""` to show Chinese (or Japanese) only.

### Performance

- Texture is **1088×608** by default (`SS = 8`)
- The script **skips redrawing and re-uploading when nothing changed** —
  a PIDS only changes about once per second
- Animated effects (the terminus light) quantise their phase into **10 steps**,
  so the texture is re-uploaded ~9 times per second instead of 60
- Drop `SS` to 4 if it's too heavy; raise it to 10 / 12 for more sharpness

---

## File structure

```
HKL-Split-Flap-Display/
├── pack.mcmeta                          # pack declaration (1.0.7)
├── pack.png                             # pack icon, "1.0.7 CN/JA" stamped
├── preview.png
├── LICENSE                              # MIT
├── NOTICE.md                            # third-party attribution
├── README.md (EN)  README_ZH.md  README_JA.md
├── screenshots/ingame.png
└── assets/
    ├── jsblock/
    │   ├── joban_custom_resources.json  # registers both presets
    │   ├── scripts/
    │   │   ├── next_train_cn.js         # Chinese renderer
    │   │   └── next_train_ja.js         # Japanese renderer
    │   └── textures/pids/
    │       ├── next_train_cn/thumbnail.png
    │       └── next_train_ja/thumbnail.png
    └── minecraft/
        ├── sounds.json                  # registers the flip sound
        └── sounds/sc3818/split_flap_pre.ogg
```

---

## Hacking on it: five Rhino gotchas in JCM

The script runs on the **Rhino 1.9.1** engine embedded in JCM, which differs from
browser/Node JavaScript in several ways. Read these before editing:

### 1. Never use `const` inside a loop body

Rhino treats block-level `const` as **function-scoped** and does **not**
re-initialise it on each iteration. A `const` inside a `for` loop silently keeps
the first iteration's value:

```js
// ✗ splitRuns("Next Train") returns "NNNNNNNNNN"
for (var i = 0; i < s.length; i++) { const c = s.charAt(i); ... }

// ✓ use var
for (var i = 0; i < s.length; i++) { var c = s.charAt(i); ... }
```

That's why **every function body in this pack uses `var`** (top-level config still uses `const`).

### 2. No duplicate names inside one function

Rhino does **function-level** duplicate checks for block-level `let` / `const`.
Declaring `const x` in both branches of an `if`/`else` fails outright with
`redefinition or conflict of variable "x"`. Use distinct names.

### 3. Don't use `new Color(r, g, b)`

`java.awt.Color` has both `Color(int,int,int)` and `Color(float,float,float)`;
Rhino picks the **float** overload → `IllegalArgumentException`. Use the single-arg form:

```js
new Color((r << 16) | (g << 8) | b)   // ✓
```

Same ambiguity for `Font.deriveFont(int style)` vs `deriveFont(float size)` —
**always use the two-arg form** `deriveFont(style, size)`.

### 4. Don't use `Font.deriveFont(ITALIC)` for italics

JCM's `Resources.getSystemFont()` returns fonts loaded via `Font.createFont`,
which are not in the system font registry, so `deriveFont(ITALIC)` is unreliable.
This pack implements italics with `g.shear(-0.21, 0)` plus an x compensation.

### 5. Sound positions are **relative**

The docs for `PIDSScriptContext.getSoundManager()` say
"**The base position are set to the block's position**", and the `pos` argument of
`playSound(id, pos, ...)` is **relative to that base position**.
So pass the **zero vector** `new Vector3f(0, 0, 0)` (i.e. sound at the block).
Passing an absolute position such as `pids.blockPos()` puts the source at twice
the coordinates — completely out of earshot.

### What happens on error

A script crash does not produce a black screen; it renders
`PIDS script error` plus the message, so you can read the problem in-game.

---

## How this was verified

Every change went through these layers:

| Layer | What is checked |
| --- | --- |
| Structure | `pack.mcmeta` / preset JSON / script paths agree; parentheses balanced |
| Static | No `const`/`let` shadowing, no multi-arg `Color`, no single-arg `deriveFont` |
| **Real Rhino** | `create`/`render`/`dispose` compiled and executed on actual Rhino 1.9.1 + real `java.awt` |
| Boundaries | no arrivals, no route data, LCD 133×72, PIDS 1A 90×46, single train, 40×20 small, 272×152 large |
| Behaviour | service-type parsing, line caching, flip direction, current-station marker, flip sound, multi-line picker |
| Rendering | frame-by-frame simulation rendering, error screens forbidden |

Dynamic behaviour such as the flip animation and the terminus light is
**verified pixel by pixel**, not eyeballed:

- Flip: an assertion test guarantees "the bottom half must not move until the flap lands"
- Terminus light: per-phase sampling proves "radius constant, only colour moves grey↔white"
- Route map: 8 regression cases assert the exact station / lit / grey counts, including
  two lines on one PIDS, an express on a different platform of the same station, and a
  parallel line that covers the first train's stops

---

## Contributors

- **ChihayaAnonQWQ** — project lead, the Chinese renderer, layout calibration, packaging and releases
- **SC3818** — the **Japanese renderer**, the **split-flap sound**, the **car-count display**
  and the **flip-animation refinements**

### AI-Generated Content Disclosure

This project **was developed with AI assistance**: parts of the renderer
implementation, the layout calibration and the verification tooling were drafted
with an AI assistant, then reviewed by hand and tested against the real Rhino
engine and in game before being included in a release.

The AI is not a copyright holder — see the licence below.

## License

[MIT](LICENSE) — `Copyright (c) 2026 ChihayaAnonQWQ and SC3818`

> The layout design references the Hana-Koshi Line split-flap display built by
> Forest_E233 on the Let's Play Server, for study and personal use.
> MTR and Joban Client Mod remain the property of their respective authors.
>
> See [NOTICE.md](NOTICE.md) for third-party attribution.
