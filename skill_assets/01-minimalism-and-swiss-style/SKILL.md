---
name: 01-minimalism-and-swiss-style
description: "极简主义 / 瑞士国际主义（Minimalism & Swiss Style）。零装饰、严格网格、绝对留白。适用于 Enterprise apps, dashboards, documentation sites, SaaS platforms, professional tools；不用于 Creative portfolios, entertainment, playful brands, artistic experiments。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Minimalism & Swiss Style · 极简主义 / 瑞士国际主义

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 1950s Swiss |
| 复杂度 | Low |
| 关键词 | Clean, simple, spacious, functional, white space, high contrast, geometric, sans-serif, grid-based, essential |
| 适用 | Enterprise apps, dashboards, documentation sites, SaaS platforms, professional tools |
| 不适用 | Creative portfolios, entertainment, playful brands, artistic experiments |
| 别名 | Minimal\|Minimalism\|Minimalism (Frame) |

## 配色

主色：Monochromatic, Black #000000, White #FFFFFF

辅色：Neutral (Beige #F5F1E8, Grey #808080, Taupe #B38B6D), Primary accent

可直接取用的色值：`#000000` `#FFFFFF` `#F5F1E8` `#808080` `#B38B6D`

## 设计令牌

```css
:root {
  --spacing: 2rem;
  --border-radius: 0px;
  --font-weight: 400-700;
  --shadow: none;
  --accent-color: single primary only;
}
```

## 效果与动效

Subtle hover (200-250ms), smooth transitions, sharp shadows if any, clear type hierarchy, fast loading

## 实现清单

- Grid-based layout 12-16 columns
- Typography hierarchy clear
- No unnecessary decorations
- text contrast measured against the chosen project target
- Mobile responsive grid

## CSS 关键字

```text
display: grid, gap: 2rem, font-family: sans-serif, color: #000 or #FFF, max-width: 1200px, clean borders, no box-shadow unless necessary
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ◐ Medium |
| 框架兼容 | tailwind\|bootstrap\|mui |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a minimalist landing page. Use: white space, geometric layouts, sans-serif fonts, high contrast, grid-based structure, essential elements only. Avoid shadows and gradients. Focus on clarity and functionality.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
