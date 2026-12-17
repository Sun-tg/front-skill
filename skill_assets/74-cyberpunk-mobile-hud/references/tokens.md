# Cyberpunk Mobile HUD · 视觉令牌

## 色值

`#0A0A0F` `#12121A` `#00FF88` `#FF00FF` `#00D4FF` `#E0E0E0` `#FF3366` `#2A2A3A` `#1C1C2E`

## 色板

主色：Void #0A0A0F, Card #12121A

辅色：Neon Green #00FF88, Neon Magenta #FF00FF, Cyber Cyan #00D4FF, Neutral Text #E0E0E0, Alert Red #FF3366, Border #2A2A3A

## 设计变量

```css
:root {
  --bg: #0A0A0F;
  --card: #12121A;
  --fg: #E0E0E0;
  --muted: #1C1C2E;
  --accent: #00FF88;
  --accent2: #FF00FF;
  --accent3: #00D4FF;
  --border: #2A2A3A;
  --destructive: #FF3366;
  --radius: 0px;
  --font-heading: Orbitron;
  --font-body: JetBrains Mono;
}
```

## 材质与动效

Deep void background with neon radiance, chamfered 45° corners via SVG/Skia, scanline overlay, CRT flicker opacity oscillation, glitch animations (translateX ±2), neon pulses around buttons, HUD corner brackets, terminal prompt text inputs, heavy use of blurView holographic panels

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | not-recommended |
| 深色模式 | supported |
| 首选模式 | dark |
| RTL 级别 | caveats |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:high\|drivers:animation,large-images |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | react-native\|custom\|expo |
