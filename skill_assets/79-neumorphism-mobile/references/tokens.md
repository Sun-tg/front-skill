# Neumorphism (Mobile) · 视觉令牌

## 色值

`#6C63FF` `#E0E5EC` `#3D4852` `#6B7280` `#D1D9E6`

## 色板

主色：Accent Violet #6C63FF, Clay Base #E0E5EC

辅色：Text Dark #3D4852, Text Muted #6B7280, Shadow Light rgba(255,255,255,0.6), Shadow Dark rgba(163,177,198,0.7), Inset Background #D1D9E6

## 设计变量

```css
:root {
  --bg: #E0E5EC;
  --text: #3D4852;
  --muted: #6B7280;
  --accent: #6C63FF;
  --shadow-light: rgba(255,255,255,0.6);
  --shadow-dark: rgba(163,177,198,0.7);
  --inset-bg: #D1D9E6;
  --radius-card: 32px;
  --radius-button: 16px;
  --font: Plus Jakarta Sans or System;
}
```

## 材质与动效

Full-screen #E0E5EC base, dual-layer shadow via nested View (light top-left + dark bottom-right), extruded convex resting state, inset concave pressed/input state, Reanimated scale 0.97 on press, shadow opacity interpolates 1→0.4 on press, Haptics Light on every interaction, 8pt grid, no blur shadows (no shadowRadius blend), nested depth (extruded card contains inset icon slot)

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
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✗ Low-Conversion |
| 框架兼容 | react-native\|react-native-shadow-2\|react-native-reanimated |
