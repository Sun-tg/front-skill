---
name: 72-bold-typography-mobile-poster
description: "大字海报（移动）（Bold Typography (Mobile Poster)）。48–72px 标题、朱红点缀与通栏排版。适用于 Creative brand heroes, reading-focused apps, event/exhibition pages, editorial mobile experiences, landing hero sections；不用于 Utility dashboards, kids apps, playful consumer products, contexts needing many icons or heavy imagery。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Bold Typography (Mobile Poster) · 大字海报（移动）

## 定位

| 项 | 值 |
|---|---|
| 类型 | Mobile |
| 状态 | supplemental |
| 起源 | Editorial 2020s |
| 复杂度 | Medium |
| 关键词 | bold typography, editorial, poster, broadsheet, vermillion, negative space, edge-to-edge type, underline CTA, near-black, warm white |
| 适用 | Creative brand heroes, reading-focused apps, event/exhibition pages, editorial mobile experiences, landing hero sections |
| 不适用 | Utility dashboards, kids apps, playful consumer products, contexts needing many icons or heavy imagery |
| 父风格 | exaggerated-minimalism |

## 配色

主色：Near Black #0A0A0A, Warm White #FAFAFA

辅色：Muted #1A1A1A, Secondary Text #737373, Accent Vermillion #FF3D00, Border #262626

可直接取用的色值：`#0A0A0A` `#FAFAFA` `#1A1A1A` `#737373` `#FF3D00` `#262626`

## 设计令牌

```css
:root {
  --bg: #0A0A0A;
  --fg: #FAFAFA;
  --muted: #1A1A1A;
  --muted-fg: #737373;
  --accent: #FF3D00;
  --accent-fg: #0A0A0A;
  --border: #262626;
  --font-primary: Inter Tight;
  --font-display: Playfair Display Italic;
  --font-mono: JetBrains Mono;
}
```

## 效果与动效

Hero headlines 48–72px (5:1 vs body size), tight tracking (-1.5px), edge-to-edge type, massive vertical spacing (60px+), underline CTAs (2–3px accent line), instant 200ms transitions (no bounce), strictly 0px radius containers, color shifts for active state instead of elevation

## 实现清单

- H1 at least 4–5× body size
- All containers 0 radius
- Underline CTA pattern used
- Large vertical gaps between sections
- No shadows or soft corners
- Accent used only for interaction
- Text bleeds to/over screen edges
- Animation timings 200ms
- Accessible contrast ≥ 18:1
- Body text never below 16px

## CSS 关键字

```text
backgroundColor: '#0A0A0A', color: '#FAFAFA', accent: '#FF3D00', borderColor: '#262626', borderRadius: 0, paddingHorizontal: 24, headline style: fontSize:56–72, fontWeight:'700/800', letterSpacing:-1.5, lineHeight:1.1*fontSize, body: fontSize:16–18, lineHeight:1.6*fontSize, underline CTA: 2–3px height View under text, transition: 200ms cubic-bezier(0.25,0,0,1)
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | react-native\|expo |
| 首选模式 | dark |
| RTL 支持 | full |

## 提示词素材

Design a Bold Typography (Mobile Poster) mobile interface using bold typography, editorial, poster, broadsheet, vermillion, negative space, edge-to-edge type, underline CTA. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
