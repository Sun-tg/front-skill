---
name: 35-e-ink-paper
description: "电子墨水 / 纸张（E-Ink / Paper）。米白纸基、墨黑衬线、无阴影无渐变。适用于 Reading apps, digital newspapers, minimal journals, distraction-free writing, slow-living brands；不用于 Gaming, video platforms, high-energy marketing, dark mode dependent apps。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# E-Ink / Paper · 电子墨水 / 纸张

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Digital Well-being |
| 复杂度 | Low |
| 关键词 | Paper-like, matte, high contrast, texture, reading, calm, slow tech, monochrome |
| 适用 | Reading apps, digital newspapers, minimal journals, distraction-free writing, slow-living brands |
| 不适用 | Gaming, video platforms, high-energy marketing, dark mode dependent apps |
| 别名 | E-Ink Paper\|E-Ink/Paper |

## 配色

主色：Off-White #FDFBF7, Paper White #F5F5F5, Ink Black #1A1A1A

辅色：Pencil Grey #4A4A4A, Highlighter Yellow #FFFF00 (accent)

可直接取用的色值：`#FDFBF7` `#F5F5F5` `#1A1A1A` `#4A4A4A` `#FFFF00` `#E0E0E0`

## 设计令牌

```css
:root {
  --paper-bg: #FDFBF7;
  --ink-color: #1A1A1A;
  --pencil-grey: #4A4A4A;
  --border-color: #E0E0E0;
  --font-reading: Georgia;
  --transition: none;
}
```

## 效果与动效

No motion blur, distinct page turns, grain/noise texture, sharp transitions (no fade)

## 实现清单

- Paper background color
- High contrast text
- No animations
- Reading optimized
- Distraction-free
- Print-friendly

## CSS 关键字

```text
background: #FDFBF7 (paper white), color: #1A1A1A, transition: none, font-family: serif for reading, no gradients, border: 1px solid #E0E0E0, texture overlay (noise)
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | not-recommended |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ Medium |
| 框架兼容 | tailwind\|css |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design an e-ink/paper style interface. Use: high contrast black on off-white, paper texture, no animations (instant transitions), reading-focused, minimal UI chrome, distraction-free, calm aesthetic, monochrome.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
