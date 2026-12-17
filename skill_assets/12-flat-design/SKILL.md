---
name: 12-flat-design
description: "扁平化（Flat Design）。纯色、零阴影、零渐变、限色四到六种。适用于 Web apps, mobile apps, cross-platform, startup MVPs, user-friendly, SaaS, dashboards, corporate；不用于 Complex 3D, premium/luxury, artistic portfolios, immersive experiences, high-detail。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Flat Design · 扁平化

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2010s Modern |
| 复杂度 | Low |
| 关键词 | 2D, minimalist, bold colors, no shadows, clean lines, simple shapes, typography-focused, modern, icon-heavy |
| 适用 | Web apps, mobile apps, cross-platform, startup MVPs, user-friendly, SaaS, dashboards, corporate |
| 不适用 | Complex 3D, premium/luxury, artistic portfolios, immersive experiences, high-detail |

## 配色

主色：Solid bright: Red, Orange, Blue, Green, limited palette (4-6 max)

辅色：Complementary colors, muted secondaries, high saturation, clean accents

## 设计令牌

```css
:root {
  --shadow: none;
  --color-palette: 4-6 solid;
  --border-radius: 2px;
  --gradient: none;
  --icons: simplified SVG;
  --animation: minimal 150-200ms;
}
```

## 效果与动效

No gradients/shadows, simple hover (color/opacity shift), fast loading, clean transitions (150-200ms ease), minimal icons

## 实现清单

- No shadows/gradients
- 4-6 solid colors max
- Clean lines consistent
- Simple shapes used
- Icon-heavy layout
- High saturation colors
- Fast loading verified

## CSS 关键字

```text
box-shadow: none, background: solid color, border-radius: 0-4px, color: solid (no gradients), fill: solid, stroke: 1-2px, font: bold sans-serif, icons: simplified SVG
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|bootstrap\|mui |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Create a flat, 2D interface with bold colors, no shadows/gradients, clean lines, simple geometric shapes, icon-heavy, typography-focused, minimal ornamentation. Use 4-6 solid, bright colors in a limited palette with high saturation.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
