---
name: 84-minimal-and-direct
description: "已废弃，替代项：minimal-single-column。极简直达（Minimal & Direct）。680px 单栏、大留白与极低动效。适用于 Simple service landing pages, indie products, consulting services, micro SaaS, freelancer portfolios；不用于 Feature-heavy products, complex explanations, multi-product showcases。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Minimal & Direct · 极简直达

## 定位

| 项 | 值 |
|---|---|
| 类型 | Landing Page |
| 状态 | deprecated |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Minimal text, white space heavy, single column layout, direct messaging, clean typography, visual-centric, fast-loading |
| 适用 | Simple service landing pages, indie products, consulting services, micro SaaS, freelancer portfolios |
| 不适用 | Feature-heavy products, complex explanations, multi-product showcases |

## 配色

主色：Monochromatic primary, white background, single accent color for CTA, black/dark grey text

辅色：Minimal secondary colors, reserved for critical CTAs only, neutral supporting elements

可直接取用的色值：`#1A1A1A` `#FFFFFF`

## 设计令牌

```css
:root {
  --content-max-width: 680px;
  --spacing-large: 4rem;
  --font-size-body: 18px;
  --line-height: 1.6;
  --color-text: #1a1a1a;
  --color-bg: #ffffff;
}
```

## 效果与动效

Very subtle hover effects, minimal animations, fast page load (no heavy animations), smooth scroll

## 实现清单

- Single column centered
- White space generous
- One primary CTA only
- No decorative images
- Page weight < 500KB
- Load time < 2s

## CSS 关键字

```text
max-width: 680px, margin: 0 auto, padding: 4rem 2rem, font-size: 18-20px, line-height: 1.6, minimal animations, no box-shadow, clean borders only
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|bootstrap |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a minimal direct landing page. Use: single column layout, maximum white space, essential content only, one CTA, clean typography, no decorative elements, fast loading, direct messaging.

## 替代关系

| 项 | 值 |
|---|---|
| 替代域 | landing |
| 替代标识 | minimal-single-column |

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
