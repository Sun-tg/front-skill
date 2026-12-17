---
name: 88-storytelling-driven
description: "已废弃，替代项：scroll-triggered-storytelling。叙事驱动（Storytelling-Driven）。整屏分章、滚动揭示与衬线叙事。适用于 Brand/startup stories, mission-driven products, premium/lifestyle brands, documentary-style products, educational；不用于 Technical/complex products (unless narrative-driven), traditional enterprise software。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Storytelling-Driven · 叙事驱动

## 定位

| 项 | 值 |
|---|---|
| 类型 | Landing Page |
| 状态 | deprecated |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Narrative flow, visual story progression, section transitions, consistent character/brand voice, emotional messaging, journey visualization |
| 适用 | Brand/startup stories, mission-driven products, premium/lifestyle brands, documentary-style products, educational |
| 不适用 | Technical/complex products (unless narrative-driven), traditional enterprise software |

## 配色

主色：Brand primary, warm/emotional colors, varied accent colors per story section, high visual variety

辅色：Story section color coding, emotional state colors (calm, excitement, success), transitional gradients

## 设计令牌

```css
:root {
  --section-min-height: 100vh;
  --reveal-duration: 600ms;
  --narrative-font: serif;
  --chapter-spacing: 8rem;
  --timeline-color: accent;
  --parallax-speed: 0.5;
}
```

## 效果与动效

Section-to-section animations, scroll-triggered reveals, character/icon animations, morphing transitions, parallax narrative

## 实现清单

- Story flows naturally
- Scroll reveals smooth
- Sections timed well
- Emotional hooks present
- Mobile story readable
- Skip option available

## CSS 关键字

```text
scroll-snap sections, Intersection Observer for reveals, parallax backgrounds, section transitions, timeline CSS, narrative typography (varied sizes), image-text alternating
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|bootstrap |
| 首选模式 | auto |
| RTL 支持 | caveats |

## 提示词素材

Design a storytelling landing page. Use: narrative flow sections, scroll-triggered reveals, chapter-like structure, emotional imagery, brand journey visualization, founder story, mission statement, timeline progression.

## 替代关系

| 项 | 值 |
|---|---|
| 替代域 | landing |
| 替代标识 | scroll-triggered-storytelling |

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
