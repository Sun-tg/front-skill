---
name: 89-bento-grids
description: "已废弃，替代项：bento-box-grid。便当盒网格（旧版）（Bento Grids (Legacy)）。模块化圆角卡片与柔和阴影。适用于 Product features, dashboards, personal sites, marketing summaries, galleries；不用于 Long-form reading, data tables, complex forms。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Bento Grids (Legacy) · 便当盒网格（旧版）

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | deprecated |
| 起源 | 2020s Apple/Linear |
| 复杂度 | Low |
| 关键词 | Apple-style, modular, cards, organized, clean, hierarchy, grid, rounded, soft |
| 适用 | Product features, dashboards, personal sites, marketing summaries, galleries |
| 不适用 | Long-form reading, data tables, complex forms |

## 配色

主色：Off-white #F5F5F7, Clean White #FFFFFF, Text #1D1D1F

辅色：Subtle accents, soft shadows, blurred backdrops

可直接取用的色值：`#F5F5F7` `#FFFFFF` `#1D1D1F`

## 设计令牌

```css
:root {
  --grid-gap: 20px;
  --card-radius: 24px;
  --card-bg: #FFFFFF;
  --page-bg: #F5F5F7;
  --shadow: soft;
}
```

## 效果与动效

Hover scale (1.02), soft shadow expansion, smooth layout shifts, content reveal

## 实现清单

- Grid layout (CSS Grid)
- Rounded corners 16-24px
- Varied card spans
- Content fits card size
- Responsive re-flow
- Apple-like aesthetic

## CSS 关键字

```text
display: grid, grid-template-columns: repeat(auto-fit, minmax(...)), gap: 1rem, border-radius: 20px, background: #FFF, box-shadow: subtle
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
| 框架兼容 | css-grid\|tailwind |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a Bento Grid layout. Use: modular grid system, rounded corners (16-24px), different card sizes (1x1, 2x1, 2x2), card-based hierarchy, soft backgrounds (#F5F5F7), subtle borders, content-first, Apple-style aesthetic.

## 替代关系

| 项 | 值 |
|---|---|
| 替代域 | style |
| 替代标识 | bento-box-grid |

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
