---
name: 30-kinetic-typography
description: "动态字体排版（Kinetic Typography）。文字本身是图像：错位、描边、连续滚动。适用于 Hero sections, marketing sites, video platforms, storytelling, creative portfolios, landing pages；不用于 Long-form content, accessibility-critical, data interfaces, forms, elderly users。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Kinetic Typography · 动态字体排版

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Modern |
| 复杂度 | High |
| 关键词 | Motion text, animated type, moving letters, dynamic, typing effect, morphing, scroll-triggered text |
| 适用 | Hero sections, marketing sites, video platforms, storytelling, creative portfolios, landing pages |
| 不适用 | Long-form content, accessibility-critical, data interfaces, forms, elderly users |

## 配色

主色：Flexible - high contrast recommended, bold colors for emphasis, animation-friendly palette

辅色：Accent colors for emphasis, transition colors, gradient text fills

## 设计令牌

```css
:root {
  --text-animation-duration: 1s;
  --letter-delay: 0.05s;
  --typing-speed: 100ms;
  --gradient-text: linear-gradient(90deg, #color1, #color2);
  --morph-duration: 0.5s;
}
```

## 效果与动效

@keyframes text animation, typing effect, background-clip: text, GSAP ScrollTrigger, split text

## 实现清单

- Text animations smooth
- Prefers-reduced-motion respected
- Fallback for no-JS
- Mobile performance ok
- Typing effect timed
- Scroll triggers work

## CSS 关键字

```text
@keyframes for text animation, background-clip: text, GSAP SplitText, typing effect (steps()), transform on letters, scroll-triggered (Intersection Observer), variable fonts for morphing
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ Very High |
| 框架兼容 | gsap\|framer-motion |
| 首选模式 | auto |
| RTL 支持 | caveats |

## 提示词素材

Design with kinetic typography. Use: animated text, scroll-triggered reveals, typing effects, letter-by-letter animations, morphing text, gradient text fills, oversized hero text, text as the main visual element.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
