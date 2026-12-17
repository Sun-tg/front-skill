---
name: 53-executive-dashboard
description: "高管仪表盘（Executive Dashboard）。大字号 KPI、趋势箭头与告警色。适用于 C-suite dashboards, business summary reports, decision-maker dashboards, strategic planning views；不用于 Detailed analyst dashboards, technical deep-dives, operational monitoring。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Executive Dashboard · 高管仪表盘

## 定位

| 项 | 值 |
|---|---|
| 类型 | BI/Analytics |
| 状态 | supplemental |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | High-level KPIs, large key metrics, minimal detail, summary view, trend indicators, at-a-glance insights, executive summary |
| 适用 | C-suite dashboards, business summary reports, decision-maker dashboards, strategic planning views |
| 不适用 | Detailed analyst dashboards, technical deep-dives, operational monitoring |
| 父风格 | data-dense-dashboard |

## 配色

主色：Brand colors, professional palette (blue/grey/white), accent for KPIs, red for alerts/concerns

辅色：KPI highlight colors: positive (green), negative (red), neutral (grey), trend arrow colors

可直接取用的色值：`#22C55E` `#F59E0B` `#EF4444`

## 设计令牌

```css
:root {
  --kpi-font-size: 48px;
  --sparkline-height: 32px;
  --status-green: #22C55E;
  --status-yellow: #F59E0B;
  --status-red: #EF4444;
  --card-min-width: 280px;
}
```

## 效果与动效

KPI value animations (count-up), trend arrow direction animations, metric card hover lift, alert pulse effect

## 实现清单

- KPIs 4-6 maximum
- Trends visible
- Status colors clear
- One-page view
- Mobile simplified
- Print-friendly layout

## CSS 关键字

```text
display: flex for KPI row, large font-size (24-48px) for metrics, sparkline SVG inline, status indicators (border-left color), card shadows for hierarchy, responsive breakpoints
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | not-recommended |
| 转化导向 | ✗ Not applicable |
| 框架兼容 | recharts\|chartjs\|d3 |
| 首选模式 | auto |
| RTL 支持 | partial |

## 提示词素材

Design an executive dashboard. Use: large KPI cards (4-6 max), trend sparklines, high-level summary only, clean layout with white space, traffic light indicators (red/yellow/green), at-a-glance insights, minimal detail.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
