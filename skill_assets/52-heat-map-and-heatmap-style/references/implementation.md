# Heat Map & Heatmap Style · 实现规则

## 适用场景

Geographical analysis, performance matrices, correlation analysis, user behavior heatmaps, temperature/intensity data

## 禁用场景

Linear data representation, categorical comparisons (use bar charts), small datasets

## 关键词索引

Color-coded grid/matrix, data intensity visualization, geographical heat maps, correlation matrices, cell-based representation, gradient coloring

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

## 提示词素材

Design a heatmap visualization. Use: color gradient scale (cool to hot), cell-based grid, intensity legend, hover tooltips, geographic or matrix layout, divergent color scheme for +/- values, accessible color alternatives.
