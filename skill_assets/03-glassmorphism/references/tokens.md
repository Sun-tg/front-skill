# Glassmorphism · 视觉令牌

## 色值

`#0080FF` `#8B00FF` `#FF1493` `#20B2AA`

## 色板

主色：Translucent white: rgba(255,255,255,0.1-0.3)

辅色：Vibrant: Electric Blue #0080FF, Neon Purple #8B00FF, Vivid Pink #FF1493, Teal #20B2AA

## 设计变量

```css
:root {
  --blur-amount: 15px;
  --glass-opacity: 0.15;
  --border-color: rgba(255,255,255,0.2);
  --background: vibrant color;
  --text-color: light/dark based on BG;
}
```

## 材质与动效

Backdrop blur (10-20px), subtle border (1px solid rgba white 0.2), light reflection, Z-depth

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
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|mui\|chakra |
