---
name: 20-data-dense-dashboard
description: "高密度数据看板（Data-Dense Dashboard）。极高信息密度、紧凑间距、表格化排布。适用于 Business intelligence dashboards, financial analytics, enterprise reporting, operational dashboards, data warehousing；不用于 Marketing dashboards, consumer-facing analytics, simple reporting。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Data-Dense Dashboard · 高密度数据看板

## 定位

| 项 | 值 |
|---|---|
| 类型 | BI/Analytics |
| 状态 | active |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Multiple charts/widgets, data tables, KPI cards, minimal padding, grid layout, space-efficient, maximum data visibility |
| 适用 | Business intelligence dashboards, financial analytics, enterprise reporting, operational dashboards, data warehousing |
| 不适用 | Marketing dashboards, consumer-facing analytics, simple reporting |
| 别名 | Data-Dense |

## 配色

主色：Neutral primary (light grey/white #F5F5F5), data colors (blue/green/red), dark text #333333

辅色：Chart colors: success (green #22C55E), warning (amber #F59E0B), alert (red #EF4444), neutral (grey)

可直接取用的色值：`#F5F5F5` `#333333` `#22C55E` `#F59E0B` `#EF4444`

## 设计令牌

```css
:root {
  --grid-gap: 8px;
  --card-padding: 12px;
  --font-size-small: 12px;
  --table-row-height: 36px;
  --sidebar-width: 240px;
  --header-height: 56px;
}
```

## 效果与动效

Hover tooltips, chart zoom on click, row highlighting on hover, smooth filter animations, data loading spinners

## 实现清单

- Grid layout 12 columns
- KPI cards responsive
- Tables sortable
- Filters functional
- Loading states for data
- Export functionality

## CSS 关键字

```text
display: grid, grid-template-columns: repeat(12, 1fr), gap: 8px, padding: 12px, font-size: 12-14px, overflow: auto for tables, compact card design, sticky headers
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
| RTL 支持 | partial |

## 提示词素材

Design a data-dense dashboard. Use: multiple chart widgets, KPI cards row, data tables with sorting, minimal padding (8-12px), efficient grid layout, filter sidebar, dense but readable typography, maximum information density.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
