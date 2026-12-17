---
name: 58-user-behavior-analytics
description: "用户行为分析（User Behavior Analytics）。漏斗与流向图、留存网格。适用于 Conversion funnel analysis, user journey tracking, engagement analytics, cohort analysis, retention tracking；不用于 Real-time operational metrics, technical system monitoring, financial transactions。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# User Behavior Analytics · 用户行为分析

## 定位

| 项 | 值 |
|---|---|
| 类型 | BI/Analytics |
| 状态 | supplemental |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Funnel visualization, user flow diagrams, conversion tracking, engagement metrics, user journey mapping, cohort analysis |
| 适用 | Conversion funnel analysis, user journey tracking, engagement analytics, cohort analysis, retention tracking |
| 不适用 | Real-time operational metrics, technical system monitoring, financial transactions |
| 父风格 | data-dense-dashboard |

## 配色

主色：Funnel stage colors: high engagement (green), drop-off (red), conversion (blue), user flow arrows (grey)

辅色：Stage completion colors (success), abandonment colors (warning), engagement levels (gradient), cohort colors

可直接取用的色值：`#3B82F6`

## 设计令牌

```css
:root {
  --funnel-width: 100%;
  --stage-colors: gradient;
  --flow-opacity: 0.6;
  --cohort-cell-size: 40px;
  --retention-line-color: #3B82F6;
  --engagement-scale: 5 levels;
}
```

## 效果与动效

Funnel animation (fill-down), flow diagram animations (connection draw), conversion pulse, engagement bar fill

## 实现清单

- Funnel stages clear
- Flow diagram readable
- Conversions calculated
- Cohorts comparable
- Retention trends visible
- Privacy compliant

## CSS 关键字

```text
SVG funnel with gradients, Sankey diagram library, percentage labels, cohort grid cells, retention chart (line/area), click heatmap overlay, session timeline
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✗ Not applicable |
| 框架兼容 | recharts\|chartjs\|d3 |
| 首选模式 | auto |
| RTL 支持 | partial |

## 提示词素材

Design a user behavior analytics dashboard. Use: funnel visualization, user flow diagrams (Sankey), conversion metrics, engagement heatmaps, cohort tables, retention curves, session replay indicators.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
