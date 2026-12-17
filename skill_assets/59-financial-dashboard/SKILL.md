---
name: 59-financial-dashboard
description: "财务仪表盘（Financial Dashboard）。盈亏配色、瀑布图与数字滚动。适用于 Financial reporting, accounting dashboards, portfolio tracking, budget monitoring, banking analytics；不用于 Simple business dashboards, entertainment/social metrics, non-financial data。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Financial Dashboard · 财务仪表盘

## 定位

| 项 | 值 |
|---|---|
| 类型 | BI/Analytics |
| 状态 | supplemental |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Revenue metrics, profit/loss visualization, budget tracking, financial ratios, portfolio performance, cash flow, audit trail |
| 适用 | Financial reporting, accounting dashboards, portfolio tracking, budget monitoring, banking analytics |
| 不适用 | Simple business dashboards, entertainment/social metrics, non-financial data |
| 父风格 | data-dense-dashboard |

## 配色

主色：Financial colors: profit (green #22C55E), loss (red #EF4444), neutral (grey), trust (dark blue #003366)

辅色：Revenue highlight (green), expenses (red), budget variance (orange/red), balance (grey), accuracy (blue)

可直接取用的色值：`#22C55E` `#EF4444` `#003366` `#F3F4F6`

## 设计令牌

```css
:root {
  --currency-symbol: $;
  --decimal-places: 2;
  --profit-color: #22C55E;
  --loss-color: #EF4444;
  --variance-threshold: 10%;
  --table-header-bg: #F3F4F6;
}
```

## 效果与动效

Number animations (count-up), trend direction indicators, percentage change animations, profit/loss color transitions

## 实现清单

- Currency formatted
- Decimals consistent
- P&L clear
- Budget variance shown
- Audit trail complete
- Export to Excel

## CSS 关键字

```text
number formatting (Intl.NumberFormat), waterfall chart (positive/negative bars), variance coloring, table with totals row, sparkline for trends, sticky column headers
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

Design a financial dashboard. Use: revenue/expense charts, profit margins, budget vs actual, cash flow waterfall, financial ratios, audit trail table, currency formatting, period comparisons.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
