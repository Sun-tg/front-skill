# Chromatic Aberration / RGB Split · 视觉令牌

## 色值

`#FF0000` `#00FF00` `#0000FF` `#000000`

## 色板

主色：Offset RGB: Red #FF0000, Green #00FF00, Blue #0000FF, Black #000000

辅色：Neon accents, scan lines, noise overlays, error colors

## 设计变量

```css
:root {
  --rgb-offset: 2px;
  --red-channel: #FF0000;
  --green-channel: #00FF00;
  --blue-channel: #0000FF;
  --glitch-duration: 0.3s;
  --scanline-opacity: 0.1;
}
```

## 材质与动效

RGB offset animation, glitch timing, scan line movement, noise flicker, distortion on hover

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
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ✓ High |
| 框架兼容 | custom\|gsap |
