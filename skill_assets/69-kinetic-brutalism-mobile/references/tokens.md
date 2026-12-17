# Kinetic Brutalism (Mobile) · 视觉令牌

## 色值

`#DFE104` `#09090B` `#FAFAFA` `#27272A` `#A1A1AA` `#3F3F46` `#000000`

## 色板

主色：Acid Yellow #DFE104, Rich Black #09090B

辅色：Off-white #FAFAFA, Dark Gray #27272A, Zinc #A1A1AA, Border Zinc #3F3F46

## 设计变量

```css
:root {
  --bg: #09090B;
  --fg: #FAFAFA;
  --muted: #27272A;
  --muted-fg: #A1A1AA;
  --accent: #DFE104;
  --accent-fg: #000000;
  --border: #3F3F46;
  --radius: 0px;
  --border-width: 2px;
  --shadow: none;
  --marquee-speed: 5000ms;
  --press-duration: 100ms;
  --font: Space Grotesk or Inter;
}
```

## 材质与动效

Infinite marquee (Reanimated, Linear easing, 5s loop, hard clip), hero parallax (scale 1.0→1.3 + fade), sticky section header push, card flood inversion on press (bg→#DFE104, text→#000000), haptic Medium on every press, scroll-triggered interpolate transforms, 0px radius, 2px borders, 100ms color transitions

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 首选模式 | dark |
| RTL 级别 | caveats |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High energy |
| 框架兼容 | react-native\|expo\|react-native-reanimated\|nativewind |
