---
name: 06-vibrant-and-block-based
description: "高饱和色块（Vibrant & Block-based）。大块高饱和色面、几何拼接、强对比。适用于 Startups, creative agencies, gaming, social media, youth-focused, entertainment, consumer；不用于 Financial institutions, healthcare, formal business, government, conservative, elderly。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Vibrant & Block-based · 高饱和色块

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Bold, energetic, playful, block layout, geometric shapes, high color contrast, duotone, modern, energetic |
| 适用 | Startups, creative agencies, gaming, social media, youth-focused, entertainment, consumer |
| 不适用 | Financial institutions, healthcare, formal business, government, conservative, elderly |
| 别名 | Vibrant & Block |

## 配色

主色：Neon Green #39FF14, Electric Purple #BF00FF, Vivid Pink #FF1493, Bright Cyan #00FFFF, Sunburst #FFAA00

辅色：Complementary: Orange #FF7F00, Shocking Pink #FF006E, Lime #CCFF00, triadic schemes

可直接取用的色值：`#39FF14` `#BF00FF` `#FF1493` `#00FFFF` `#FFAA00` `#FF7F00` `#FF006E` `#CCFF00`

## 设计令牌

```css
:root {
  --block-gap: 48px;
  --typography-size: 32px+;
  --color-palette: 4-6 vibrant colors;
  --animation: continuous pattern;
  --contrast-ratio: 7:1+;
}
```

## 效果与动效

Large sections (48px+ gaps), animated patterns, bold hover (color shift), scroll-snap, large type (32px+), 200-300ms

## 实现清单

- Block layout with 48px+ gaps
- Large typography 32px+
- 4-6 vibrant colors max
- Animated patterns active
- Scroll-snap enabled
- High contrast verified (7:1+)

## CSS 关键字

```text
display: flex/grid with large gaps (48px+), font-size: 32px+, background: animated patterns (CSS), color: neon/vibrant colors, animation: continuous pattern movement
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|chakra\|styled-components |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design an energetic, vibrant interface with bold block layouts, geometric shapes, high color contrast, large typography (32px+), animated background patterns, duotone effects. Perfect for startups and youth-focused apps. Use 4-6 contrasting colors from complementary/triadic schemes.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
