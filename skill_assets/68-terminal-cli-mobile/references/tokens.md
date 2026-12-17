# Terminal CLI (Mobile) · 视觉令牌

## 色值

`#33FF00` `#050505` `#FFB000` `#1A3D1A` `#FF3333`

## 色板

主色：Matrix Green #33FF00, OLED Black #050505

辅色：Amber #FFB000, Muted Green #1A3D1A, Error Red #FF3333, Border Green #33FF00

## 设计变量

```css
:root {
  --bg: #050505;
  --fg-primary: #33FF00;
  --fg-amber: #FFB000;
  --fg-muted: #1A3D1A;
  --fg-error: #FF3333;
  --border: #33FF00;
  --radius: 0px;
  --font: SpaceMono-Regular or JetBrains Mono;
  --font-sizes: 12 14 16 only;
  --blink-duration: 500ms;
  --scanline-opacity: 0.05;
}
```

## 材质与动效

Blinking cursor (500ms opacity loop), typewriter text reveal hook, scanline overlay (repeating lines 0.05 opacity), ASCII art headers, instant color inversion on press (bg-green text-black), haptic on every keystroke, boot sequence splash on launch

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
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✗ Low |
| 框架兼容 | react-native\|expo\|nativewind |
