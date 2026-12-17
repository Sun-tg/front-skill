---
name: 62-swiss-modernism-2-0
description: "瑞士现代主义 2.0（Swiss Modernism 2.0）。12 栏网格、数学间距与单一强调色。适用于 Corporate sites, architecture, editorial, SaaS, museums, professional services, documentation；不用于 Playful brands, children's sites, entertainment, gaming, emotional storytelling。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Swiss Modernism 2.0 · 瑞士现代主义 2.0

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | supplemental |
| 起源 | 1950s Swiss + 2020s |
| 复杂度 | Low |
| 关键词 | Grid system, Helvetica, modular, asymmetric, international style, rational, clean, mathematical spacing |
| 适用 | Corporate sites, architecture, editorial, SaaS, museums, professional services, documentation |
| 不适用 | Playful brands, children's sites, entertainment, gaming, emotional storytelling |
| 别名 | Swiss Modernism |
| 父风格 | minimalism-and-swiss-style |

## 配色

主色：#000000, #FFFFFF, #F5F5F5, single vibrant accent only

辅色：Minimal secondary, accent for emphasis only, no gradients

可直接取用的色值：`#000000` `#FFFFFF` `#F5F5F5`

## 设计令牌

```css
:root {
  --grid-columns: 12;
  --grid-gap: 1rem;
  --base-unit: 8px;
  --font-primary: Inter;
  --color-text: #000000;
  --color-bg: #FFFFFF;
  --accent: single vibrant;
}
```

## 效果与动效

display: grid, grid-template-columns: repeat(12 1fr), gap: 1rem, mathematical ratios, clear hierarchy

## 实现清单

- 12-column grid strict
- Spacing mathematical
- Typography hierarchy clear
- Single accent only
- No decorations
- High contrast verified

## CSS 关键字

```text
display: grid, grid-template-columns: repeat(12, 1fr), gap: 1rem (8px base unit), font-family: Inter/Helvetica, font-weight: 400-700, color: #000/#FFF, single accent
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|bootstrap\|foundation |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design with Swiss Modernism 2.0. Use: strict grid system (12 columns), Helvetica/Inter fonts, mathematical spacing, asymmetric balance, high contrast, minimal decoration, clean hierarchy, single accent color.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
