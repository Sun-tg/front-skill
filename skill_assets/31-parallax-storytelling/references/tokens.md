# Parallax Storytelling · 视觉令牌

## 色板

主色：Story-dependent, often gradients and natural colors, section-specific palettes

辅色：Section transition colors, depth layer colors, narrative mood colors

## 设计变量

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

## 材质与动效

transform: translateY(scroll), position: fixed/sticky, perspective: 1px, scroll-triggered animations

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
| 性能 | cost:high\|drivers:animation,large-images |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | not-recommended |
| 转化导向 | ✓ High |
| 框架兼容 | custom\|locomotive-scroll |
