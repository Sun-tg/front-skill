---
name: 79-neumorphism-mobile
description: "新拟态（移动）（Neumorphism (Mobile)）。冷灰基底与双向柔光浮雕。适用于 Minimal hardware controls, smart home apps, aesthetic utility tools, health monitors, brand showcase pages；不用于 High-density data, bright multi-color apps, apps needing strong visual hierarchy via color, dark-mode-only products。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Neumorphism (Mobile) · 新拟态（移动）

## 定位

| 项 | 值 |
|---|---|
| 类型 | Mobile |
| 状态 | supplemental |
| 起源 | Tools/Lifestyle |
| 复杂度 | Medium |
| 关键词 | neumorphism, soft ui, dual shadow, extruded, inset, clay surface, monochromatic, cool grey, haptic, ceramic, physical, depth |
| 适用 | Minimal hardware controls, smart home apps, aesthetic utility tools, health monitors, brand showcase pages |
| 不适用 | High-density data, bright multi-color apps, apps needing strong visual hierarchy via color, dark-mode-only products |
| 父风格 | neumorphism |

## 配色

主色：Accent Violet #6C63FF, Clay Base #E0E5EC

辅色：Text Dark #3D4852, Text Muted #6B7280, Shadow Light rgba(255,255,255,0.6), Shadow Dark rgba(163,177,198,0.7), Inset Background #D1D9E6

可直接取用的色值：`#6C63FF` `#E0E5EC` `#3D4852` `#6B7280` `#D1D9E6`

## 设计令牌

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

## 效果与动效

Full-screen #E0E5EC base, dual-layer shadow via nested View (light top-left + dark bottom-right), extruded convex resting state, inset concave pressed/input state, Reanimated scale 0.97 on press, shadow opacity interpolates 1→0.4 on press, Haptics Light on every interaction, 8pt grid, no blur shadows (no shadowRadius blend), nested depth (extruded card contains inset icon slot)

## 实现清单

- Single #E0E5EC base applied across all screens
- Dual shadow (light+dark) implemented via nested View
- Extruded resting state on cards/buttons
- Inset concave state on inputs
- Scale 0.97 press + shadow opacity interpolation
- Haptics Light on all presses
- No black shadows or white backgrounds
- Nested depth pattern (extruded→inset)
- Accent #6C63FF on active/focus only
- 8pt grid spacing

## CSS 关键字

```text
backgroundColor: '#E0E5EC', textPrimary: '#3D4852', textMuted: '#6B7280', accent: '#6C63FF', shadowLight: 'rgba(255,255,255,0.6)', shadowDark: 'rgba(163,177,198,0.7)', insetBg: '#D1D9E6', radiusCard: 32, radiusButton: 16, radiusPill: 999, shadowOffset: 6, shadowRadius: 10
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | not-recommended |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✗ Low-Conversion |
| 框架兼容 | react-native\|react-native-shadow-2\|react-native-reanimated |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a Neumorphism (Mobile) mobile interface using neumorphism, soft ui, dual shadow, extruded, inset, clay surface, monochromatic, cool grey. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
