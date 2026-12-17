---
name: 69-kinetic-brutalism-mobile
description: "动态粗野主义（移动）（Kinetic Brutalism (Mobile)）。酸性黄、超大字与无限跑马灯。适用于 Immersive storytelling apps, brand flagship mobile, music/culture platforms, sports apps, underground zines, limited-edition product drops, performance dashboards；不用于 Calm informational apps, healthcare, finance contexts needing trust, children's, any context where aggressive typography feels inappropriate。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Kinetic Brutalism (Mobile) · 动态粗野主义（移动）

## 定位

| 项 | 值 |
|---|---|
| 类型 | Mobile |
| 状态 | supplemental |
| 起源 | 2020s Mobile Brutalism |
| 复杂度 | High |
| 关键词 | kinetic, brutalism, motion, marquee, acid yellow, uppercase, oversized, aggressive typography, street, zine, high contrast, scroll-driven, haptic, reanimated |
| 适用 | Immersive storytelling apps, brand flagship mobile, music/culture platforms, sports apps, underground zines, limited-edition product drops, performance dashboards |
| 不适用 | Calm informational apps, healthcare, finance contexts needing trust, children's, any context where aggressive typography feels inappropriate |
| 父风格 | brutalism |

## 配色

主色：Acid Yellow #DFE104, Rich Black #09090B

辅色：Off-white #FAFAFA, Dark Gray #27272A, Zinc #A1A1AA, Border Zinc #3F3F46

可直接取用的色值：`#DFE104` `#09090B` `#FAFAFA` `#27272A` `#A1A1AA` `#3F3F46` `#000000`

## 设计令牌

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

## 效果与动效

Infinite marquee (Reanimated, Linear easing, 5s loop, hard clip), hero parallax (scale 1.0→1.3 + fade), sticky section header push, card flood inversion on press (bg→#DFE104, text→#000000), haptic Medium on every press, scroll-triggered interpolate transforms, 0px radius, 2px borders, 100ms color transitions

## 实现清单

- Infinite marquee rows (Reanimated
- no fade edges)
- Hero parallax scroll (scale+opacity Interpolate)
- All display text uppercase
- 0px border-radius
- 2px borders
- Acid yellow card flood on press
- Haptic Medium on every interaction
- Font scale helper (windowWidth/375*size)
- Safe area for massive headers
- Reduced motion stops marquees

## CSS 关键字

```text
borderRadius: 0, borderWidth: 2, borderColor: '#3F3F46', backgroundColor: '#09090B', color: '#FAFAFA', fontWeight: '800 or 900', letterSpacing: -1 (large) or 2 (labels), lineHeight: 0.9–1.1 * fontSize, Reanimated withRepeat marquee timing 5000ms Easing.linear, Interpolate scroll→scale + opacity, Haptics.impactAsync(Medium), scale press: 0.95, 100ms color transitions
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High energy |
| 框架兼容 | react-native\|expo\|react-native-reanimated\|nativewind |
| 首选模式 | dark |
| RTL 支持 | caveats |

## 提示词素材

Design a Kinetic Brutalism (Mobile) mobile interface using kinetic, brutalism, motion, marquee, acid yellow, uppercase, oversized, aggressive typography. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
