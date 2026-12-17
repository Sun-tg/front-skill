---
name: 04-brutalism
description: "粗野主义（Brutalism）。无圆角、粗黑边框、硬位移阴影、原色直出。适用于 Design portfolios, artistic projects, counter-culture brands, editorial/media sites, tech blogs；不用于 Corporate environments, conservative industries, critical accessibility, customer-facing professional。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Brutalism · 粗野主义

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 1950s Brutalist |
| 复杂度 | Low |
| 关键词 | Raw, unpolished, stark, high contrast, plain text, default fonts, visible borders, asymmetric, anti-design |
| 适用 | Design portfolios, artistic projects, counter-culture brands, editorial/media sites, tech blogs |
| 不适用 | Corporate environments, conservative industries, critical accessibility, customer-facing professional |

## 配色

主色：Primary: Red #FF0000, Blue #0000FF, Yellow #FFFF00, Black #000000, White #FFFFFF

辅色：Limited: Neon Green #00FF00, Hot Pink #FF00FF, minimal secondary

可直接取用的色值：`#FF0000` `#0000FF` `#FFFF00` `#000000` `#FFFFFF` `#00FF00` `#FF00FF`

## 设计令牌

```css
:root {
  --border-radius: 0px;
  --transition-duration: 0s;
  --font-weight: 700-900;
  --colors: primary only;
  --border-style: visible;
  --grid-visible: true;
}
```

## 效果与动效

No smooth transitions (instant), sharp corners (0px), bold typography (700+), visible grid, large blocks

## 实现清单

- No border-radius (0px)
- No transitions (instant)
- Bold typography (700+)
- Pure primary colors used
- Visible grid/borders
- Asymmetric layout intentional

## CSS 关键字

```text
border-radius: 0px, transition: none or 0s, font-family: system-ui or monospace, font-weight: 700+, border: visible 2-4px, colors: #FF0000, #0000FF, #FFFF00, #000000, #FFFFFF
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ✗ Low |
| 框架兼容 | tailwind\|bootstrap |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Create a brutalist design with raw, unpolished, stark aesthetic. Use pure primary colors (red, blue, yellow), black & white, no smooth transitions (instant), sharp corners, bold large typography, visible grid lines, default system fonts, intentional 'broken' design elements.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
