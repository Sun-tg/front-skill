---
name: 44-editorial-grid-magazine
description: "编辑栅格 / 杂志（Editorial Grid / Magazine）。多栏网格、衬线大标题、细线分隔与图注。适用于 News sites, blogs, magazines, editorial content, long-form articles, journalism, publishing；不用于 Dashboards, apps, e-commerce catalogs, real-time data, short-form content。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Editorial Grid / Magazine · 编辑栅格 / 杂志

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Editorial Digital |
| 复杂度 | Low |
| 关键词 | Magazine layout, asymmetric grid, editorial typography, pull quotes, drop caps, column layout, print-inspired |
| 适用 | News sites, blogs, magazines, editorial content, long-form articles, journalism, publishing |
| 不适用 | Dashboards, apps, e-commerce catalogs, real-time data, short-form content |
| 别名 | Editorial Grid |

## 配色

主色：High contrast: Black #000000, White #FFFFFF, accent brand color

辅色：Muted supporting, pull quote highlights, byline colors, section dividers

可直接取用的色值：`#000000` `#FFFFFF`

## 设计令牌

```css
:root {
  --grid-cols: asymmetric;
  --body-font: Georgia/Merriweather;
  --heading-font: bold sans;
  --drop-cap-size: 4em;
  --pull-quote-size: 1.5em;
  --column-gap: 2rem;
}
```

## 效果与动效

Smooth scroll, reveal on scroll, parallax images, text animations, page-flip transitions

## 实现清单

- Grid asymmetric
- Typography editorial
- Pull quotes styled
- Drop caps present
- Images large/impactful
- Mobile reflows well

## CSS 关键字

```text
display: grid with named areas, column-count for text, ::first-letter for drop caps, blockquote styling, figure/figcaption, gap variations, font: serif for body, variable widths
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ Medium |
| 框架兼容 | css-grid\|tailwind |
| 首选模式 | auto |
| RTL 支持 | caveats |

## 提示词素材

Design an editorial magazine layout. Use: asymmetric grid, pull quotes, drop caps, multi-column text, large imagery, bylines, section dividers, print-inspired typography, article hierarchy, white space balance.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
