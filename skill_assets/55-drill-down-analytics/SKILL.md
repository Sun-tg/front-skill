---
name: 55-drill-down-analytics
description: "下钻分析（Drill-Down Analytics）。面包屑层级、逐级展开与深度缩进。适用于 Sales analytics, product analytics, funnel analysis, multi-dimensional data exploration, business intelligence；不用于 Simple linear data, single-metric dashboards, streaming real-time dashboards。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Drill-Down Analytics · 下钻分析

## 定位

| 项 | 值 |
|---|---|
| 类型 | BI/Analytics |
| 状态 | supplemental |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Hierarchical data exploration, expandable sections, interactive drill-down paths, summary-to-detail flow, context preservation |
| 适用 | Sales analytics, product analytics, funnel analysis, multi-dimensional data exploration, business intelligence |
| 不适用 | Simple linear data, single-metric dashboards, streaming real-time dashboards |
| 父风格 | data-dense-dashboard |

## 配色

主色：Primary brand, breadcrumb colors, drill-level indicator colors, hierarchy depth colors

辅色：Drill-down path indicator colors, level-specific colors, highlight colors for selected level, transition colors

## 设计令牌

```css
:root {
  --breadcrumb-separator: /;
  --expand-duration: 300ms;
  --level-indent: 24px;
  --back-button-size: 40px;
  --context-bar-height: 48px;
  --drill-transition: 300ms ease;
}
```

## 效果与动效

Drill-down expand animations, breadcrumb click transitions, smooth detail reveal, level change smooth, data reload animation

## 实现清单

- Breadcrumbs clear
- Back navigation easy
- Expand animation smooth
- Context preserved
- Mobile drill works
- Deep links supported

## CSS 关键字

```text
breadcrumb nav with separators, details/summary for expand, transition for drill animation, position: sticky breadcrumb, nested grid layouts, smooth scroll to detail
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

Design a drill-down analytics dashboard. Use: breadcrumb navigation, expandable sections, summary-to-detail flow, back button prominent, level indicators, context preservation, hierarchical data display.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
