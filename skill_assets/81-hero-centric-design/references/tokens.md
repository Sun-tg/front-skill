# Hero-Centric Design · 视觉令牌

## 色板

主色：Brand primary color, white/light backgrounds for contrast, accent color for CTA

辅色：Supporting colors for secondary CTAs, accent highlights, trust elements (testimonials, logos)

## 设计变量

```css
:root {
  --hero-min-height: 100vh;
  --headline-size: clamp(2rem, 5vw, 4rem);
  --cta-padding: 1rem 2rem;
  --overlay-opacity: 0.5;
  --text-shadow: 0 2px 4px rgba(0,0,0,0.3);
}
```

## 材质与动效

Smooth scroll reveal, fade-in animations on hero, subtle background parallax, CTA glow/pulse effect

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 首选模式 | auto |
| RTL 级别 | partial |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ Very High |
| 框架兼容 | tailwind\|bootstrap |
