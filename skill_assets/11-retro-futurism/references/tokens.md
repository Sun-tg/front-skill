# Retro-Futurism · 视觉令牌

## 色值

`#0080FF` `#FF006E` `#00FFFF` `#1A1A2E` `#5D34D0` `#C0C0C0` `#FFD700` `#FF10F0` `#000000`

## 色板

主色：Neon Blue #0080FF, Hot Pink #FF006E, Cyan #00FFFF, Deep Black #1A1A2E, Purple #5D34D0

辅色：Metallic Silver #C0C0C0, Gold #FFD700, duotone, 80s Pink #FF10F0, neon accents

## 设计变量

```css
:root {
  --neon-colors: #0080FF #FF006E #00FFFF;
  --background: #000000;
  --font-family: monospace;
  --effect: glitch+glow;
  --scanline-opacity: 0.3;
  --crt-effect: true;
}
```

## 材质与动效

CRT scanlines (::before overlay), neon glow (text-shadow+box-shadow), glitch effects (skew/offset keyframes)

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 首选模式 | dark |
| RTL 级别 | full |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ◐ Medium |
| 框架兼容 | tailwind\|css-in-js |
