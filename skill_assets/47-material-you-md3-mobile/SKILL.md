---
name: 47-material-you-md3-mobile
description: "Material 3 表现力（Material 3 Expressive (Mobile)）。色调分层色板、28px 大圆角、状态涟漪。适用于 Android, Wear OS, and Pixel-aligned products using Material 3 components；不用于 Ultra-minimal brutalist brands, terminal/hacker aesthetics, monochrome editorial apps。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Material 3 Expressive (Mobile) · Material 3 表现力

## 定位

| 项 | 值 |
|---|---|
| 类型 | Mobile |
| 状态 | active |
| 起源 | Google Material Design 3 |
| 复杂度 | Medium |
| 关键词 | material 3 expressive, vibrant color, spring motion, adaptive components, flexible typography, contrasting shapes, android |
| 适用 | Android, Wear OS, and Pixel-aligned products using Material 3 components |
| 不适用 | Ultra-minimal brutalist brands, terminal/hacker aesthetics, monochrome editorial apps |
| 别名 | Material You\|Material You (MD3 Mobile)\|MD3 Mobile\|M3 Expressive\|Material Design 3 Expressive |

## 配色

主色：Primary Violet #6750A4, Secondary Container #E8DEF8, Tertiary #7D5260

辅色：Surface #FFFBFE, On Surface #1C1B1F, Surface Container #F3EDF7, Outline #79747E

可直接取用的色值：`#6750A4` `#E8DEF8` `#7D5260` `#FFFBFE` `#1C1B1F` `#F3EDF7` `#79747E` `#FFFFFF` `#1D192B`

## 设计令牌

```css
:root {
  --md3-bg: #FFFBFE;
  --md3-on-surface: #1C1B1F;
  --md3-primary: #6750A4;
  --md3-on-primary: #FFFFFF;
  --md3-secondary-container: #E8DEF8;
  --md3-on-secondary-container: #1D192B;
  --md3-tertiary: #7D5260;
  --md3-surface-container: #F3EDF7;
  --md3-outline: #79747E;
  --radius-pill: 999px;
  --easing-emphasized: cubic-bezier(0.2,0,0,1);
}
```

## 效果与动效

Tonal elevation (overlay colors instead of strong shadows), pill-shaped buttons and chips (borderRadius 999), emphasized easing Easing.bezier(0.2,0,0,1), state layers (pressed overlays 10–15% opacity), Reanimated-filled label float for inputs, HapticFeedback on FAB/toggles

## 实现清单

- MD3 color tokens applied (background/surface/container)
- All CTAs are pill-shaped
- State-layer overlays instead of opacity 0.5 hacks
- Emphasized easing used for all animations
- Floating label inputs implemented
- FAB uses tertiary color with correct elevation
- Safe areas respected for organic shapes
- No pure white background
- No harsh box-shadows (ambient only)

## CSS 关键字

```text
borderRadius: 999 (buttons/chips), containerRadius: 16–28, backgroundColor: '#FFFBFE', colorPrimary: '#6750A4', colorSecondaryContainer: '#E8DEF8', colorSurfaceContainer: '#F3EDF7', outlineColor: '#79747E', Pressable state-layer overlay (opacity 0.1–0.15), Easing.bezier(0.2,0,0,1), HapticFeedback.impactMedium on FAB, floating label using Reanimated translateY/scale
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | material-3\|jetpack-compose\|android-views\|flutter |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a Material 3 Expressive mobile interface with vibrant semantic color, contrasting shapes, flexible typography, adaptive components, spring motion, and reduced-motion alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
