# Cyberpunk UI · 视觉令牌

## 色值

`#00FF00` `#FF00FF` `#00FFFF` `#0D0D0D`

## 色板

主色：#00FF00 (Matrix Green), #FF00FF (Magenta), #00FFFF (Cyan), #0D0D0D (Dark)

辅色：Neon gradients, scanline overlays, glitch colors, terminal green accents

## 设计变量

```css
:root {
  --bg-dark: #0D0D0D;
  --neon-green: #00FF00;
  --neon-magenta: #FF00FF;
  --neon-cyan: #00FFFF;
  --scanline-opacity: 0.1;
  --glitch-duration: 0.3s;
}
```

## 材质与动效

Neon glow (text-shadow), glitch animations (skew/offset), scanlines (::before overlay), terminal fonts

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | not-recommended |
| 深色模式 | supported |
| 首选模式 | auto |
| RTL 级别 | full |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ◐ Medium |
| 框架兼容 | tailwind\|css |
