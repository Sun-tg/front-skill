---
name: 57-predictive-analytics
description: "预测分析（Predictive Analytics）。虚线预测曲线、置信区间与异常标记。适用于 Forecasting dashboards, anomaly detection systems, trend prediction dashboards, AI-powered analytics, budget planning；不用于 Historical-only dashboards, simple reporting, real-time operational dashboards。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Predictive Analytics · 预测分析

## 定位

| 项 | 值 |
|---|---|
| 类型 | BI/Analytics |
| 状态 | supplemental |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Forecast lines, confidence intervals, trend projections, scenario modeling, AI-driven insights, anomaly detection visualization |
| 适用 | Forecasting dashboards, anomaly detection systems, trend prediction dashboards, AI-powered analytics, budget planning |
| 不适用 | Historical-only dashboards, simple reporting, real-time operational dashboards |
| 父风格 | data-dense-dashboard |

## 配色

主色：Forecast line color (distinct from actual), confidence interval shading, anomaly highlight (red alert), trend colors

辅色：High confidence (dark color), low confidence (light color), anomaly colors (red/orange), normal trend (green/blue)

可直接取用的色值：`#F59E0B` `#8B5CF6` `#6366F1`

## 设计令牌

```css
:root {
  --forecast-dash: 5 5;
  --confidence-opacity: 0.2;
  --anomaly-color: #F59E0B;
  --prediction-color: #8B5CF6;
  --scenario-toggle-width: 48px;
  --ai-accent: #6366F1;
}
```

## 效果与动效

Forecast line animation on draw, confidence band fade-in, anomaly pulse alert, smoothing function animations

## 实现清单

- Forecast line distinct
- Confidence bands visible
- Anomalies highlighted
- Scenarios switchable
- Predictions dated
- Accuracy shown

## CSS 关键字

```text
stroke-dasharray for forecast lines, fill-opacity for confidence bands, anomaly markers (circles), tooltip for predictions, toggle switches for scenarios, gradient for probability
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

Design a predictive analytics dashboard. Use: forecast lines (dashed), confidence intervals (shaded bands), trend projections, anomaly highlights, scenario toggles, AI insight cards, probability indicators.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
