---
name: 31-parallax-storytelling
description: "视差叙事（Parallax Storytelling）。分层景深、滚动推进的章节式叙事。适用于 Brand storytelling, product launches, case studies, portfolios, annual reports, marketing campaigns；不用于 E-commerce, dashboards, mobile-first, SEO-critical, accessibility-required。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Parallax Storytelling · 视差叙事

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Modern |
| 复杂度 | High |
| 关键词 | Scroll-driven, narrative, layered scrolling, immersive, progressive disclosure, cinematic, scroll-triggered |
| 适用 | Brand storytelling, product launches, case studies, portfolios, annual reports, marketing campaigns |
| 不适用 | E-commerce, dashboards, mobile-first, SEO-critical, accessibility-required |
| 别名 | Parallax |

## 配色

主色：Story-dependent, often gradients and natural colors, section-specific palettes

辅色：Section transition colors, depth layer colors, narrative mood colors

## 设计令牌

```css
:root {
  --parallax-speed-bg: 0.3;
  --parallax-speed-mid: 0.6;
  --parallax-speed-fg: 1;
  --section-height: 100vh;
  --transition-duration: 600ms;
  --perspective: 1px;
}
```

## 效果与动效

transform: translateY(scroll), position: fixed/sticky, perspective: 1px, scroll-triggered animations

## 实现清单

- Layers parallax smoothly
- Story flows naturally
- Mobile alternative provided
- Performance optimized
- Skip option available
- Reduced motion fallback

## CSS 关键字

```text
position: fixed/sticky, transform: translateY(calc()), perspective: 1px, z-index layering, scroll-snap-type, Intersection Observer for triggers, will-change: transform
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:high\|drivers:animation,large-images |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | not-recommended |
| 转化导向 | ✓ High |
| 框架兼容 | custom\|locomotive-scroll |
| 首选模式 | auto |
| RTL 支持 | caveats |

## 提示词素材

Design a parallax storytelling page. Use: scroll-driven narrative, layered backgrounds (3-5 layers), fixed/sticky sections, cinematic transitions, progressive disclosure, full-screen chapters, depth perception.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
