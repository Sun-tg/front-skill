---
name: 71-neo-brutalism-mobile
description: "新粗野主义（移动）（Neo Brutalism (Mobile)）。奶油底、4px 黑边与硬位移阴影。适用于 Creative tools, collab platforms, Gen Z marketing & e-commerce, portfolio sites, sticker-book style content apps；不用于 Serious enterprise apps, conservative industries, sober fintech, accessibility-first contexts (must tune contrast)。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Neo Brutalism (Mobile) · 新粗野主义（移动）

## 定位

| 项 | 值 |
|---|---|
| 类型 | Mobile |
| 状态 | supplemental |
| 起源 | 2020s Neo-Brutalism |
| 复杂度 | High |
| 关键词 | neo brutalism, pop art, stickers, thick borders, cream background, hot red, vivid yellow, soft violet, hard offset shadow, mechanical press, collage |
| 适用 | Creative tools, collab platforms, Gen Z marketing & e-commerce, portfolio sites, sticker-book style content apps |
| 不适用 | Serious enterprise apps, conservative industries, sober fintech, accessibility-first contexts (must tune contrast) |
| 父风格 | neubrutalism |

## 配色

主色：Cream #FFFDF5, Hot Red #FF6B6B, Vivid Yellow #FFD93D

辅色：Soft Violet #C4B5FD, Pure Black #000000, White #FFFFFF

可直接取用的色值：`#FFFDF5` `#FF6B6B` `#FFD93D` `#C4B5FD` `#000000` `#FFFFFF`

## 设计令牌

```css
:root {
  --bg: #FFFDF5;
  --ink: #000000;
  --accent-primary: #FF6B6B;
  --accent-secondary: #FFD93D;
  --accent-muted: #C4B5FD;
  --white: #FFFFFF;
  --border-primary: 4px solid #000000;
  --shadow-offset-small: 4px;
  --shadow-offset-medium: 8px;
  --radius: 0px;
  --radius-pill: 999px;
  --font: Space Grotesk;
}
```

## 效果与动效

Thick 4px black borders on all major elements, hard offset shadows (4–8px, no blur), mechanical press: translateX/Y equal to shadow offset, slightly rotated cards/badges (-2deg/2deg), high-saturation color blocking, spring/linear animations only

## 实现清单

- 4px borders on major elements
- Hard offset shadow implemented via extra View
- Mechanical press hides shadow
- Cream canvas background
- Pop-art color palette used
- Cards/badges slightly rotated
- No gradients or soft shadows
- Only bold/black type weights
- Badges slapped with absolute positioning
- Anti-patterns (no subtle gray
- no blur) avoided

## CSS 关键字

```text
borderWidth: 4 (primary), 2 (secondary), borderRadius: 0 or 999 (badges only), backgroundColor: '#FFFDF5', shadow implemented as offset View, transform: [{translateX:4},{translateY:4}] on PressIn, fontFamily: 'SpaceGrotesk-Bold', fontWeight: '700/900', transform: [{ rotate: '-1deg' }] on cards, padding: 20
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | not-recommended |
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | react-native\|expo\|nativewind |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a Neo Brutalism (Mobile) mobile interface using neo brutalism, pop art, stickers, thick borders, cream background, hot red, vivid yellow, soft violet. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
