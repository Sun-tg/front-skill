---
name: 46-bauhaus
description: "包豪斯（Bauhaus (包豪斯)）。红黄蓝三原色、圆三角方几何、无装饰直线。适用于 Mobile-first apps needing high personality, onboarding flows, branding-forward product screens, artisan/design brands, editorial mobile experiences；不用于 Enterprise dashboards, accessibility-critical contexts (requires extra a11y work), data-heavy screens, conservative industries。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Bauhaus (包豪斯) · 包豪斯

## 定位

| 项 | 值 |
|---|---|
| 类型 | Mobile |
| 状态 | active |
| 起源 | 1919 Bauhaus Movement |
| 复杂度 | Medium |
| 关键词 | bauhaus, geometric, constructivist, primary colors, hard shadow, bold, tactile, functional, poster, mechanical, architectural |
| 适用 | Mobile-first apps needing high personality, onboarding flows, branding-forward product screens, artisan/design brands, editorial mobile experiences |
| 不适用 | Enterprise dashboards, accessibility-critical contexts (requires extra a11y work), data-heavy screens, conservative industries |

## 配色

主色：Primary Red #D02020, Primary Blue #1040C0, Primary Yellow #F0C020

辅色：Background #F0F0F0 (Off-white), Foreground #121212 (Stark Black), Muted #E0E0E0

可直接取用的色值：`#D02020` `#1040C0` `#F0C020` `#F0F0F0` `#121212` `#E0E0E0`

## 设计令牌

```css
:root {
  --color-red: #D02020;
  --color-blue: #1040C0;
  --color-yellow: #F0C020;
  --color-bg: #F0F0F0;
  --color-fg: #121212;
  --border-width: 2px;
  --shadow-hard: 4px 4px 0px 0px #121212;
  --radius-block: 0px;
  --radius-pill: 9999px;
  --font-display: Outfit;
  --font-weight-hero: 900;
}
```

## 效果与动效

Hard offset shadows (4px 4px 0px black), mechanical press active:translate, no smooth hover — instant 0ms transitions, dot grid pattern on sections, slide-over transitions

## 实现清单

- Geometric shapes only (circle/square)
- Primary color blocking applied
- Hard offset shadows 4px
- border-2 border-black on all elements
- Mechanical press active state
- Outfit Black 900 uppercase headlines
- Safe area (pt-safe pb-safe) respected
- Thumb-friendly h-12/h-14 touch targets
- No hover states (mobile-only)
- Vertical rhythm single-column stack

## CSS 关键字

```text
border-radius: 0px (cards/inputs) or 9999px (buttons/FAB), box-shadow: 4px 4px 0px 0px #121212, active:translate-x-[2px] active:translate-y-[2px] active:shadow-none, border: 2px solid #121212, font-family: Outfit, font-weight: 900 uppercase tracking-tighter (headlines)
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ◐ Medium |
| 框架兼容 | react-native\|expo\|swiftui\|flutter\|tailwind |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a Bauhaus (包豪斯) mobile interface using bauhaus, geometric, constructivist, primary colors, hard shadow, bold, tactile, functional. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
