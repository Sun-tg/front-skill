# Conversion-Optimized · 视觉令牌

## 色值

`#22C55E` `#EF4444`

## 色板

主色：Primary brand color, high-contrast white/light backgrounds, warning/urgency colors for time-limited offers

辅色：Secondary CTA color (muted), trust element colors (testimonial highlights), accent for key benefits

## 设计变量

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

## 材质与动效

Hover states on CTA (color shift, slight scale), form field focus animations, loading spinner, success feedback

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
