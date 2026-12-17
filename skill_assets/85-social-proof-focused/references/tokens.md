# Social Proof-Focused · 视觉令牌

## 色值

`#FBBF24` `#F9FAFB`

## 色板

主色：Primary brand, trust colors (blue), success/growth colors (green), neutral backgrounds

辅色：Testimonial highlight colors, logo grid backgrounds (light grey), badge/achievement colors

## 设计变量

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

## 材质与动效

Testimonial carousel animations, logo grid fade-in, stat counter animations (number count-up), review star ratings

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 首选模式 | auto |
| RTL 级别 | full |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|bootstrap |
