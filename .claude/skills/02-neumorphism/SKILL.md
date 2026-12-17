---
name: 02-neumorphism
description: "新拟态（Neumorphism）界面设计与实现：同色系柔和基底上的双向柔光投影（凸起/内凹），16px 圆角、单点强调色，浅色与深色双令牌。用于生成新拟态风格的落地页、卡片、按钮、表单与看板组件，或把现有页面改造为柔光浮雕质感；不用于复杂应用、关键无障碍界面与高密度数据仪表盘。"
---

# Neumorphism · 新拟态

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Soft UI, embossed, debossed, convex, concave, light source, subtle depth, rounded (12-16px), monochromatic |
| 适用 | Health/wellness apps, meditation platforms, fitness trackers, minimal interaction UIs |
| 不适用 | Complex apps, critical accessibility, data-heavy dashboards, high-contrast required |

## 总纲

- 页面与凸起元素使用同一底色 `#E6EBF2`，层次完全由双向阴影制造，不使用硬边框（`border: none`）。
- 光从左上方来：亮影在左上（`#FFFFFF`），暗影在右下（`#C3CBD6`）。
- 凸起用外阴影；按下、悬停与输入框用内阴影（`inset`）；同一组件保持 2–3 层柔和阴影，不使用 Material 式黑白半透明投影。
- 圆角统一取 `--radius: 16px`（落在规范区间 12–16px 内），图标块与输入框、任务项按比例收敛，同级别组件保持一致。
- 强调色 `--accent`（浅色 `#2A62D6`、深色 `#8FB4FF`）只用于文字、图标、主按钮；禁止大面积铺色。主按钮在模板中为同色底 + 强调色文字，白字配 `--accent` 仅作为通用备选。
- 字体为圆润无衬线（`'Arial Rounded MT Bold','Nunito',system-ui,sans-serif`），`weight 700`，字距 `-.01em`（`h1` 为 `-.02em`），标题行高不得小于 1。

## 配色令牌

| 令牌 | 值 | 用途 |
|---|---|---|
| `--bg` | `#E6EBF2` | 页面基底 |
| `--surface` | `#E6EBF2` | 凸起/内凹组件底色（与基底同色） |
| `--text` | `#2C3440` | 正文 |
| `--muted` | `#5C6775` | 次级文字、单位（对基底 4.8:1） |
| `--line` | `#D5DCE5` | 分隔线 |
| `--accent` | `#2A62D6` | 强调（文字/图标/主按钮，对基底 4.59:1） |
| `--accent2` | `#6D4FD6` | 备用强调（对基底 4.69:1） |
| `--onaccent` | `#FFFFFF` | 强调色上的文字 |
| `--radius` | `16px` | 卡片与容器圆角 |
| `--sh-dark` / `--sh-light` | `#C3CBD6` / `#FFFFFF` | 右下暗影 / 左上亮影 |
| `--shadow` | `9px 9px 22px var(--sh-dark), -9px -9px 22px var(--sh-light)` | 标准凸起 |
| `--sh-sm` / `--sh-btn` / `--sh-ghost` / `--sh-ico` / `--sh-eyebrow` | 由 `--sh-dark` 与 `--sh-light` 组合 | 悬停、主按钮、次按钮、图标块、眉标的凸起 |
| `--sh-pressed` / `--sh-ghost-pressed` / `--sh-task` / `--sh-input` | `inset` 双向 `--sh-dark` / `--sh-light` | 按钮悬停与按下、任务项、输入框的内凹 |
| `--sh-top` | `0 6px 16px rgba(195,203,214,.5)` | 顶栏柔影 |
| `--border` | `none` | 无边框 |
| `--fh` / `--fb` | `'Arial Rounded MT Bold','Nunito',system-ui,sans-serif` | 标题/正文字体 |
| `--fw` | `700` | 字重 |
| `--tr` | `-.01em` | 字距 |

柔彩色板参考：Soft Blue `#C8E0F4`、Soft Pink `#F5E0E8`、Soft Grey `#E8E8E8`、`#F5F5F5`；辅色取自 ±30% 的同色系明度变化，配色必须保持单色系。

## 阴影配方

| 场景 | `box-shadow` |
|---|---|
| 标准凸起 | `var(--shadow)` |
| 卡片悬停 | `var(--sh-sm)` |
| 主按钮 | `var(--sh-btn)` |
| 主按钮悬停/按下 | `var(--sh-pressed)` |
| 次按钮（ghost） | `var(--sh-ghost)` / 悬停 `var(--sh-ghost-pressed)` |
| 图标块 | `var(--sh-ico)` |
| 眉标 | `var(--sh-eyebrow)` |
| 内凹任务项 | `var(--sh-task)` |
| 内凹输入框 | `var(--sh-input)` |
| 顶栏 | `var(--sh-top)` |

`style.css` 除 `:root` 与深色模式的令牌定义外不写字面色值，底色、阴影、圆角与字体全部经上方令牌引用。

通用形态：`box-shadow: -5px -5px 15px rgba(0,0,0,0.1), 5px 5px 15px rgba(255,255,255,0.8)`，按压过渡 `150ms`，可配合 `background: linear-gradient(145deg, color1, color2)` 与按下时的 `transform: scale(...)`。

## 动效

- 按压与悬停过渡取 150–200ms，只改变阴影/亮度，不做弹跳位移。
- 悬停与按下时凸起切换为 `inset` 内凹，形成按压感：`.btn:hover, .btn:active` 用 `var(--sh-pressed)`，`.ghost:hover, .ghost:active` 用 `var(--sh-ghost-pressed)`。
- `@media (prefers-reduced-motion: reduce)` 下关闭全部过渡与动画（`base.css` 已统一处理）。

## 组件配方（对应 `assets/style.css`）

- 顶栏 `.top`：同色底 + 下柔影，导航纯文字，不加大色块。
- 按钮 `.btn`（凸起）/ `.ghost`（较低凸起）/ `.btn.sm`、`.ghost.sm`（小号）；悬停切 `inset`。
- 卡片 `.card`：`padding: 28px 24px`；`.card .ico` 编号方块 `border-radius: 14px`，自身带凸起阴影。
- 看板 `.board`（外凸）→ `.cols` → `.col` → `.task`（内凹，嵌入在 board 里形成层级）。
- 指标 `.stats` → `.stat`：同色凸起卡片，`padding: 14px 16px`（≤560px 为 `12px`）；`b` 继承正文色，`span` 用 `--muted`。
- 表单 `.signup form`（外凸容器，`padding: 8px`）→ `input`（内凹）→ `.btn`。
- 眉标 `.eyebrow`：小尺寸轻凸起。浮标 `.tag`：右下角深色胶囊按钮，点击后移除自身，不参与新拟态阴影体系。

实现清单（对应 `references/implementation.md` 与 `references/style.csv` 的 `Implementation Checklist`）：

1. 圆角 12–16px 保持一致。
2. 阴影保持 2–3 层。
3. 校验粉彩色板。
4. 检查单色系配色。
5. 按压动画 150ms 平滑过渡。

## 页面结构（模板）

`assets/index.html` 是可直接运行的 Lumen 示例页：
`header.top` → `main`（`.hero` 含 `.stage/.board/.cols/.task`、`.features` 三卡片、`.stats` 四指标、`.signup` 表单）→ `footer` → `.tag` 样式标签。

样式分两层：
- `assets/base.css`：布局骨架（`.wrap`、`.top`、`.hero`、`.features`、`.stats`、`.signup`、`footer`）、焦点样式、减动效与响应式。
- `assets/style.css`：新拟态视觉覆盖（`:root` 浅色令牌、`prefers-color-scheme: dark` 深色令牌、阴影配方与圆角）。

`assets/index.html` 末尾有一段内联脚本，只负责浮标点击移除与订阅表单阻止默认提交，无外部依赖。

复用步骤：
1. 复制 `assets/index.html`、`assets/base.css`、`assets/style.css` 到目标目录，保持同级引用。
2. 替换文案与模块，保留 `.wrap` 外层与 class 命名；标题只用 `h1`、`h2`，看板列名用 `p.col-title`。
3. 新组件先写结构与 class，再在 `style.css` 里用既有令牌覆盖 `background`、`border`、`box-shadow`、`border-radius`、`color`，不新增字面色值。

## 响应式约束

- 断点：`≤1100px`（指标两列）、`≤900px`（导航隐藏、卡片与看板单列、订阅单列）、`≤560px`（左右内边距 18px、`h1` 34px）、`≤380px`（指标单列），见 `assets/base.css` 末尾。
- 必须验证 375 / 768 / 1280 三档宽度无横向溢出。
- `≤560px` 的 `.wrap` 只改左右内边距（`padding-left/right: 18px`），不得使用 `padding` 简写，否则会覆盖 `.hero`、`.features`、`.stats`、`.signup` 各自的上下留白。
- 带底色的卡片（`.card`、`.stat` 等）在窄屏必须保留内边距，文字与边框距离小于 4px 视为缺陷。
- 标题层级按 `h1` → `h2`（卡片、表单标题）→ `p.col-title`（看板列名）组织，禁止从 `h1` 跳到 `h4`。
- 标题 `h1` 行高不得小于 1，中文两行时行高 0.82–0.94 会互相重叠。
- 带背景的高亮 `span` 需独立成块（`display: inline-block` + 明确行高），避免背景侵入上一行文字。

## 无障碍与性能

- 规范评估：浅色 supported、深色 conditional、移动端 adaptable、RTL full、首选 auto、性能 `cost: low | drivers: none`、转化导向 `◐ Medium`、框架兼容 `tailwind | css-in-js`。
- 无障碍：`risk: high`，要求 `contrast-text-4.5, keyboard, visible-focus, reduced-motion`。
- 正文 `#2C3440` 于 `#E6EBF2` 为 10.48:1；`--muted` `#5C6775` 为 4.8:1；`--accent` `#2A62D6` 为 4.59:1，均可用于正文级文字；`--onaccent` 白字于 `--accent` 为 5.5:1。不得用阴影替代焦点样式，必须保留可见 `:focus-visible` 轮廓。
- 深色模式为 conditional：`style.css` 已在 `@media (prefers-color-scheme: dark)` 下重算令牌（基底 `#262A31`、正文 `#E8ECF2`、次级 `#A9B3C2`、强调 `#8FB4FF`、亮影 `#343B45`、暗影 `#1A1D22`），正文对基底 12.15:1、次级 6.8:1、强调 6.96:1。
- 焦点可见：`base.css` 为 `a`、`button`、`input` 提供 `:focus-visible` 的 2px `--accent` 轮廓与 3px 偏移，输入框偏移 1px；不得移除 `outline` 而不给替代焦点样式。
- 性能成本低，无动画驱动负担。

## 禁用与反模式

- 不用于复杂应用、关键无障碍界面、数据密集型仪表盘、需要高对比的场景。
- 不使用硬边框、纯白卡片、大面积高饱和强调色。
- 不与玻璃拟态/渐变叠加；阴影必须是同底色系的亮/暗双影，而非黑白半透明模糊。

## 参考文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `assets/index.html` | 完整示例页（Lumen 文案与结构） | 需要直接复用页面时 |
| `assets/base.css` | 布局骨架、组件基础与 900/560 断点 | 核对结构与响应式时 |
| `assets/style.css` | 新拟态视觉覆盖与新组件配方 | 编写或修改组件样式前 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字、提示词素材 | 编写组件前 |
| `references/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |

## 提示词素材

Create a neumorphic UI with soft 3D effects. Use light pastels, rounded corners (12-16px), subtle soft shadows (multiple layers), no hard lines, monochromatic color scheme with light/dark variations. Embossed/debossed effect on interactive elements.
