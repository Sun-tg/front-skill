# Neo Brutalism (Mobile) · 视觉令牌

## 色值

`#FFFDF5` `#FF6B6B` `#FFD93D` `#C4B5FD` `#000000` `#FFFFFF`

## 色板

主色：Cream #FFFDF5, Hot Red #FF6B6B, Vivid Yellow #FFD93D

辅色：Soft Violet #C4B5FD, Pure Black #000000, White #FFFFFF

## 设计变量

```css
:root {
  --bg: #FFFDF5;
  --ink: #000000;
  --accent-primary: #FF6B6B;
  --accent-secondary: #FFD93D;
  --accent-muted: #C4B5FD;
  --white: #FFFFFF;
  --border-primary: 4px solid #000000;
  --shadow-offset-small: 4px;
  --shadow-offset-medium: 8px;
  --radius: 0px;
  --radius-pill: 999px;
  --font: Space Grotesk;
}
```

## 材质与动效

Thick 4px black borders on all major elements, hard offset shadows (4–8px, no blur), mechanical press: translateX/Y equal to shadow offset, slightly rotated cards/badges (-2deg/2deg), high-saturation color blocking, spring/linear animations only

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | not-recommended |
| 首选模式 | auto |
| RTL 级别 | full |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | react-native\|expo\|nativewind |
