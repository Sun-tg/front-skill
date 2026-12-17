---
name: 56-comparative-analysis-dashboard
description: "对比分析仪表盘（Comparative Analysis Dashboard）。并排指标、涨跌色标与差异高亮。适用于 Period-over-period reporting, A/B test dashboards, market comparison, competitive analysis, regional performance；不用于 Single metric dashboards, future projections (use forecasting), real-time only (no historical)。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Comparative Analysis Dashboard · 对比分析仪表盘

## 定位

| 项 | 值 |
|---|---|
| 类型 | BI/Analytics |
| 状态 | supplemental |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Side-by-side comparisons, period-over-period metrics, A/B test results, regional comparisons, performance benchmarks |
| 适用 | Period-over-period reporting, A/B test dashboards, market comparison, competitive analysis, regional performance |
| 不适用 | Single metric dashboards, future projections (use forecasting), real-time only (no historical) |
| 父风格 | data-dense-dashboard |

## 配色

主色：Comparison colors: primary (blue), comparison (orange/purple), delta indicator (green/red)

辅色：Winning metric color (green), losing metric color (red), neutral comparison (grey), benchmark colors

可直接取用的色值：`#22C55E` `#EF4444` `#6B7280`

## 设计令牌

```css
:root {
  --positive-color: #22C55E;
  --negative-color: #EF4444;
  --neutral-color: #6B7280;
  --comparison-gap: 2rem;
  --arrow-size: 16px;
  --badge-padding: 4px 8px;
}
```

## 效果与动效

Comparison bar animations (grow to value), delta indicator animations (direction arrows), highlight on compare

## 实现清单

- Period selector works
- Deltas calculated
- Colors meaningful
- Benchmarks shown
- Mobile stacks properly
- Export comparison

## CSS 关键字

```text
display: flex for side-by-side, gap for comparison spacing, color coding (green up, red down), arrow indicators, diff highlighting, comparison table zebra striping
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

Design a comparison dashboard. Use: side-by-side metrics, period selectors (vs last month), delta indicators (+/-), benchmark lines, A/B comparison tables, winning/losing highlights, percentage change badges.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
