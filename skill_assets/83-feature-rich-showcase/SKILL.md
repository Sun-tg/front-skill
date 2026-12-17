---
name: 83-feature-rich-showcase
description: "已废弃，替代项：feature-rich-showcase。功能丰富展示（Feature-Rich Showcase）。多区块特性网格与卡片悬浮。适用于 Enterprise SaaS, software tools landing pages, platform services, complex product explanations, B2B products；不用于 Simple product pages, early-stage startups with few features, entertainment landing pages。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Feature-Rich Showcase · 功能丰富展示

## 定位

| 项 | 值 |
|---|---|
| 类型 | Landing Page |
| 状态 | deprecated |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Multiple feature sections, grid layout, benefit cards, visual feature demonstrations, interactive elements, problem-solution pairs |
| 适用 | Enterprise SaaS, software tools landing pages, platform services, complex product explanations, B2B products |
| 不适用 | Simple product pages, early-stage startups with few features, entertainment landing pages |
| 别名 | Feature-Rich |

## 配色

主色：Primary brand, bright secondary colors for feature cards, contrasting accent for CTAs

辅色：Supporting colors for: benefits (green), problems (red/orange), features (blue/purple), social proof (neutral)

## 设计令牌

```css
:root {
  --card-padding: 2rem;
  --card-radius: 12px;
  --icon-size: 48px;
  --grid-gap: 2rem;
  --section-padding: 4rem 0;
  --hover-transform: translateY(-4px);
}
```

## 效果与动效

Card hover effects (lift/scale), icon animations on scroll, feature toggle animations, smooth section transitions

## 实现清单

- Feature grid responsive
- Icons consistent style
- Card hover effects smooth
- Alternating sections contrast
- Benefits clearly stated
- Mobile stacks properly

## CSS 关键字

```text
display: grid, grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)), gap: 2rem, card hover effects (translateY -4px), icon containers, alternating background colors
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
| 框架兼容 | tailwind\|bootstrap |
| 首选模式 | auto |
| RTL 支持 | partial |

## 提示词素材

Design a feature showcase landing page. Use: grid layout for features (3-4 columns), feature cards with icons, benefit-focused copy, alternating sections, comparison tables, interactive demos, problem-solution pairs.

## 替代关系

| 项 | 值 |
|---|---|
| 替代域 | landing |
| 替代标识 | feature-rich-showcase |

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
