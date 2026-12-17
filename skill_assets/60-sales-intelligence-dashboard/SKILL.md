---
name: 60-sales-intelligence-dashboard
description: "销售情报仪表盘（Sales Intelligence Dashboard）。管道看板、排行榜与配额仪表。适用于 CRM dashboards, sales management, opportunity tracking, performance management, quota planning；不用于 Marketing analytics, customer support metrics, HR dashboards。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Sales Intelligence Dashboard · 销售情报仪表盘

## 定位

| 项 | 值 |
|---|---|
| 类型 | BI/Analytics |
| 状态 | supplemental |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Deal pipeline, sales metrics, territory performance, sales rep leaderboard, win-loss analysis, quota tracking, forecast accuracy |
| 适用 | CRM dashboards, sales management, opportunity tracking, performance management, quota planning |
| 不适用 | Marketing analytics, customer support metrics, HR dashboards |
| 父风格 | data-dense-dashboard |

## 配色

主色：Sales colors: won (green), lost (red), in-progress (blue), blocked (orange), quota met (gold), quota missed (grey)

辅色：Pipeline stage colors, rep performance colors, quota achievement colors, forecast accuracy colors

可直接取用的色值：`#E5E7EB` `#FFD700` `#C0C0C0` `#CD7F32`

## 设计令牌

```css
:root {
  --pipeline-colors: stage gradient;
  --gauge-track: #E5E7EB;
  --gauge-fill: primary;
  --rank-1-color: #FFD700;
  --rank-2-color: #C0C0C0;
  --rank-3-color: #CD7F32;
}
```

## 效果与动效

Deal movement animations, metric updates, leaderboard ranking changes, gauge needle movements, status change highlights

## 实现清单

- Pipeline stages shown
- Deals draggable
- Quotas visualized
- Rankings updated
- Territory clickable
- CRM integration

## CSS 关键字

```text
kanban columns (flex), gauge chart (SVG arc), leaderboard ranking styles, map integration (Mapbox/Google), timeline vertical, deal card with status border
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
| 框架兼容 | recharts\|chartjs |
| 首选模式 | auto |
| RTL 支持 | partial |

## 提示词素材

Design a sales intelligence dashboard. Use: pipeline funnel, deal cards (kanban), quota gauges, leaderboard table, territory map, win/loss ratios, forecast accuracy, activity timeline.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
