---
name: 52-heat-map-and-heatmap-style
description: "热力图与色阶矩阵（Heat Map & Heatmap Style）。蓝白红色阶编码强度、单元格悬停高亮。适用于 Geographical analysis, performance matrices, correlation analysis, user behavior heatmaps, temperature/intensity data；不用于 Linear data representation, categorical comparisons (use bar charts), small datasets。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Heat Map & Heatmap Style · 热力图与色阶矩阵

## 定位

| 项 | 值 |
|---|---|
| 类型 | BI/Analytics |
| 状态 | supplemental |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Color-coded grid/matrix, data intensity visualization, geographical heat maps, correlation matrices, cell-based representation, gradient coloring |
| 适用 | Geographical analysis, performance matrices, correlation analysis, user behavior heatmaps, temperature/intensity data |
| 不适用 | Linear data representation, categorical comparisons (use bar charts), small datasets |
| 别名 | Heat Map\|Heat Map & Heatmap |
| 父风格 | data-dense-dashboard |

## 配色

主色：Gradient scale: Cool (blue #0080FF) to hot (red #FF0000), neutral middle (white/yellow)

辅色：Support gradients: Light (cool blue) to dark (warm red), divergent for positive/negative data, monochromatic options

可直接取用的色值：`#0080FF` `#FF0000` `#FFFFFF`

## 设计令牌

```css
:root {
  --heatmap-cool: #0080FF;
  --heatmap-neutral: #FFFFFF;
  --heatmap-hot: #FF0000;
  --cell-size: 24px;
  --legend-width: 200px;
  --tooltip-bg: rgba(0,0,0,0.9);
}
```

## 效果与动效

Color gradient transitions on data change, cell highlighting on hover, tooltip reveal on click, smooth color animation

## 实现清单

- Color scale clear
- Legend visible
- Tooltips informative
- Colorblind alternatives
- Zoom/pan for geo
- Performance for large data

## CSS 关键字

```text
display: grid, background: linear-gradient for legend, cell hover states, tooltip positioning, color scale (blue→white→red), SVG for geographic, canvas for large datasets
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ✗ Not applicable |
| 框架兼容 | recharts\|chartjs\|d3 |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a heatmap visualization. Use: color gradient scale (cool to hot), cell-based grid, intensity legend, hover tooltips, geographic or matrix layout, divergent color scheme for +/- values, accessible color alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
