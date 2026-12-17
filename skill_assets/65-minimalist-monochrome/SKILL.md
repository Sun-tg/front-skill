---
name: 65-minimalist-monochrome
description: "极简单色（Minimalist Monochrome）。纯黑白、零圆角零阴影与按压反色。适用于 Luxury fashion e-commerce mobile, editorial publications, high-end portfolio apps, experimental/avant-garde brands, digital exhibitions；不用于 Entertainment, colorful brands, friendly consumer apps, anything requiring visual warmth or gradient。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Minimalist Monochrome · 极简单色

## 定位

| 项 | 值 |
|---|---|
| 类型 | Mobile |
| 状态 | supplemental |
| 起源 | 2020s Editorial Mobile |
| 复杂度 | Medium |
| 关键词 | monochrome, black white, editorial, austere, typographic, sharp, zero radius, high contrast, brutalist, pocket editorial, serif, mechanical |
| 适用 | Luxury fashion e-commerce mobile, editorial publications, high-end portfolio apps, experimental/avant-garde brands, digital exhibitions |
| 不适用 | Entertainment, colorful brands, friendly consumer apps, anything requiring visual warmth or gradient |
| 父风格 | minimalism-and-swiss-style |

## 配色

主色：Pure Black #000000, Pure White #FFFFFF

辅色：Muted #F5F5F5, Dark Gray #525252, Border Light #E5E5E5

可直接取用的色值：`#000000` `#FFFFFF` `#F5F5F5` `#525252` `#E5E5E5`

## 设计令牌

```css
:root {
  --color-bg: #FFFFFF;
  --color-fg: #000000;
  --color-muted: #F5F5F5;
  --color-muted-fg: #525252;
  --color-border: #000000;
  --color-border-light: #E5E5E5;
  --radius: 0px;
  --shadow: none;
  --border-hairline: 1px solid #E5E5E5;
  --border-thin: 1px solid #000000;
  --border-thick: 2px solid #000000;
  --border-heavy: 4px solid #000000;
  --font-display: Playfair Display;
  --font-body: Source Serif 4;
  --font-mono: JetBrains Mono;
}
```

## 效果与动效

Instant inversion active state (tap → bg-black text-white, zero transition-none), no shadows (strictly 2D), full-bleed horizontal rules (4px black section dividers), subtle paper noise texture (opacity: 0.03), slide-in page transitions with hard edge

## 实现清单

- 0px border-radius on ALL elements
- No shadows anywhere
- Instant inversion on every tap (transition-none)
- 4px black line separates hero from content
- Safe area respected (pt-safe pb-safe)
- h-14 touch targets
- Sticky section headers with border-b
- Typography hero: word spans full screen width
- Paper noise texture on backgrounds
- Menu word-label instead of icon

## CSS 关键字

```text
border-radius: 0px (ALL elements including modals), box-shadow: none, active:bg-black active:text-white transition-none, border-b-4 border-black (section dividers), divide-y divide-black (lists), font-family: Playfair Display (headers) + Source Serif 4 (body) + JetBrains Mono (labels), background-image: noise SVG opacity-[0.03]
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ◐ Medium |
| 框架兼容 | react-native\|expo\|swiftui\|tailwind |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a Minimalist Monochrome mobile interface using monochrome, black white, editorial, austere, typographic, sharp, zero radius, high contrast. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
