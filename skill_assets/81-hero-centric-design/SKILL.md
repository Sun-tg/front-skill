---
name: 81-hero-centric-design
description: "已废弃，替代项：hero-centric-design。主视觉中心式（Hero-Centric Design）。满屏主视觉、渐显与 CTA 辉光。适用于 SaaS landing pages, product launches, service landing pages, B2B platforms, tech companies；不用于 Complex navigation, multi-page experiences, data-heavy applications。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Hero-Centric Design · 主视觉中心式

## 定位

| 项 | 值 |
|---|---|
| 类型 | Landing Page |
| 状态 | deprecated |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Large hero section, compelling headline, high-contrast CTA, product showcase, value proposition, hero image/video, dramatic visual |
| 适用 | SaaS landing pages, product launches, service landing pages, B2B platforms, tech companies |
| 不适用 | Complex navigation, multi-page experiences, data-heavy applications |

## 配色

主色：Brand primary color, white/light backgrounds for contrast, accent color for CTA

辅色：Supporting colors for secondary CTAs, accent highlights, trust elements (testimonials, logos)

## 设计令牌

```css
:root {
  --hero-min-height: 100vh;
  --headline-size: clamp(2rem, 5vw, 4rem);
  --cta-padding: 1rem 2rem;
  --overlay-opacity: 0.5;
  --text-shadow: 0 2px 4px rgba(0,0,0,0.3);
}
```

## 效果与动效

Smooth scroll reveal, fade-in animations on hero, subtle background parallax, CTA glow/pulse effect

## 实现清单

- Hero section full viewport height
- Headline visible above fold
- CTA button high contrast
- Background image optimized (WebP)
- Text readable on background
- Mobile responsive layout

## CSS 关键字

```text
min-height: 100vh, display: flex, align-items: center, background: linear-gradient or image, text-shadow for readability, max-width: 800px for text, button with hover scale (1.05)
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ Very High |
| 框架兼容 | tailwind\|bootstrap |
| 首选模式 | auto |
| RTL 支持 | partial |

## 提示词素材

Design a hero-centric landing page. Use: full-width hero section, compelling headline (60-80 chars), high-contrast CTA button, product screenshot or video, value proposition above fold, gradient or image background, clear visual hierarchy.

## 替代关系

| 项 | 值 |
|---|---|
| 替代域 | landing |
| 替代标识 | hero-centric-design |

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
