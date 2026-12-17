---
name: 22-bento-box-grid
description: "便当盒栅格（Bento Box Grid）。不等大圆角块拼合、一块一事、疏密对比。适用于 Dashboards, product pages, portfolios, Apple-style marketing, feature showcases, SaaS；不用于 Dense data tables, text-heavy content, real-time monitoring。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Bento Box Grid · 便当盒栅格

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Apple |
| 复杂度 | Low |
| 关键词 | Modular cards, asymmetric grid, varied sizes, Apple-style, dashboard tiles, negative space, clean hierarchy, cards |
| 适用 | Dashboards, product pages, portfolios, Apple-style marketing, feature showcases, SaaS |
| 不适用 | Dense data tables, text-heavy content, real-time monitoring |
| 别名 | Bento Grids\|Masonry Grid |

## 配色

主色：Neutral base + brand accent, #FFFFFF, #F5F5F5, brand primary

辅色：Subtle gradients, shadow variations, accent highlights for interactive cards

可直接取用的色值：`#FFFFFF` `#F5F5F5` `#F5F5F7`

## 设计令牌

```css
:root {
  --grid-gap: 16px;
  --card-radius: 24px;
  --card-bg: #FFFFFF;
  --page-bg: #F5F5F7;
  --shadow: 0 4px 6px rgba(0,0,0,0.05);
  --hover-scale: 1.02;
}
```

## 效果与动效

grid-template with varied spans, rounded-xl (16px), subtle shadows, hover scale (1.02), smooth transitions

## 实现清单

- Grid responsive (4→2→1 cols)
- Card spans varied
- Rounded corners consistent
- Shadows subtle
- Content fits cards
- Hover scale (1.02)

## CSS 关键字

```text
display: grid, grid-template-columns: repeat(4, 1fr), grid-auto-rows: 200px, gap: 16px, border-radius: 24px, background: #FFFFFF, box-shadow: 0 4px 6px rgba(0,0,0,0.05)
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
| 框架兼容 | tailwind\|css-grid |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a Bento Box grid layout. Use: modular cards with varied sizes (1x1, 2x1, 2x2), Apple-style aesthetic, rounded corners (16-24px), soft shadows, clean hierarchy, asymmetric grid, neutral backgrounds (#F5F5F7), hover effects.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
