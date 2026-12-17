# Storytelling-Driven · 视觉令牌

## 色板

主色：Brand primary, warm/emotional colors, varied accent colors per story section, high visual variety

辅色：Story section color coding, emotional state colors (calm, excitement, success), transitional gradients

## 设计变量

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

## 材质与动效

Section-to-section animations, scroll-triggered reveals, character/icon animations, morphing transitions, parallax narrative

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 首选模式 | auto |
| RTL 级别 | caveats |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|bootstrap |
