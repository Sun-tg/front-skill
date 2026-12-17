---
name: 85-social-proof-focused
description: "已废弃，替代项：hero-testimonials-cta。社会证明型（Social Proof-Focused）。评价卡片、客户标灰网格与数字滚动。适用于 B2B SaaS, professional services, premium products, e-commerce conversion pages, established brands；不用于 Startup MVPs, products without users, niche/experimental products。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Social Proof-Focused · 社会证明型

## 定位

| 项 | 值 |
|---|---|
| 类型 | Landing Page |
| 状态 | deprecated |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Testimonials prominent, client logos displayed, case studies sections, reviews/ratings, user avatars, success metrics, credibility markers |
| 适用 | B2B SaaS, professional services, premium products, e-commerce conversion pages, established brands |
| 不适用 | Startup MVPs, products without users, niche/experimental products |

## 配色

主色：Primary brand, trust colors (blue), success/growth colors (green), neutral backgrounds

辅色：Testimonial highlight colors, logo grid backgrounds (light grey), badge/achievement colors

可直接取用的色值：`#FBBF24` `#F9FAFB`

## 设计令牌

```css
:root {
  --avatar-size: 64px;
  --logo-height: 40px;
  --star-color: #FBBF24;
  --metric-font-size: 3rem;
  --testimonial-bg: #F9FAFB;
  --blockquote-border: 4px solid accent;
}
```

## 效果与动效

Testimonial carousel animations, logo grid fade-in, stat counter animations (number count-up), review star ratings

## 实现清单

- Testimonials with real photos
- Logo grid 6-12 logos
- Star ratings accessible
- Metrics animated on scroll
- Case studies linked
- Mobile carousel works

## CSS 关键字

```text
testimonial cards with avatar, logo grid (grayscale filter), star rating SVGs, counter animations (count-up), blockquote styling, carousel for testimonials, metric cards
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

Design a social proof landing page. Use: testimonials with photos, client logos grid, case study cards, review ratings (stars), user count metrics, success stories, trust indicators, before/after comparisons.

## 替代关系

| 项 | 值 |
|---|---|
| 替代域 | landing |
| 替代标识 | hero-testimonials-cta |

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
