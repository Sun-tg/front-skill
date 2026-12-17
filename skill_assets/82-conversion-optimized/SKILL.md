---
name: 82-conversion-optimized
description: "已废弃，替代项：funnel-3-step-conversion。转化优化型（Conversion-Optimized）。单 CTA 表单、聚焦环与紧迫感色。适用于 E-commerce product pages, free trial signups, lead generation, SaaS pricing pages, limited-time offers；不用于 Complex feature explanations, multi-product showcases, technical documentation。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Conversion-Optimized · 转化优化型

## 定位

| 项 | 值 |
|---|---|
| 类型 | Landing Page |
| 状态 | deprecated |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Form-focused, minimalist design, single CTA focus, high contrast, urgency elements, trust signals, social proof, clear value |
| 适用 | E-commerce product pages, free trial signups, lead generation, SaaS pricing pages, limited-time offers |
| 不适用 | Complex feature explanations, multi-product showcases, technical documentation |

## 配色

主色：Primary brand color, high-contrast white/light backgrounds, warning/urgency colors for time-limited offers

辅色：Secondary CTA color (muted), trust element colors (testimonial highlights), accent for key benefits

可直接取用的色值：`#22C55E` `#EF4444`

## 设计令牌

```css
:root {
  --cta-color: high contrast primary;
  --form-max-width: 600px;
  --input-height: 48px;
  --focus-ring: 3px solid accent;
  --success-color: #22C55E;
  --error-color: #EF4444;
}
```

## 效果与动效

Hover states on CTA (color shift, slight scale), form field focus animations, loading spinner, success feedback

## 实现清单

- Single primary CTA visible
- Form fields minimal (3-5)
- Trust badges present
- Social proof above fold
- Mobile form optimized
- Loading states implemented
- A/B test ready

## CSS 关键字

```text
form with focus states, input:focus ring, button: primary color high contrast, position: sticky for CTA, max-width: 600px for form, loading spinner, success/error states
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

Design a conversion-optimized landing page. Use: single primary CTA, minimal distractions, trust badges, urgency elements (limited time), social proof (testimonials), clear value proposition, form above fold, progress indicators.

## 替代关系

| 项 | 值 |
|---|---|
| 替代域 | landing |
| 替代标识 | funnel-3-step-conversion |

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
