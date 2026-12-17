# Predictive Analytics · 视觉令牌

## 色值

`#F59E0B` `#8B5CF6` `#6366F1`

## 色板

主色：Forecast line color (distinct from actual), confidence interval shading, anomaly highlight (red alert), trend colors

辅色：High confidence (dark color), low confidence (light color), anomaly colors (red/orange), normal trend (green/blue)

## 设计变量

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

## 材质与动效

Forecast line animation on draw, confidence band fade-in, anomaly pulse alert, smoothing function animations

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 首选模式 | auto |
| RTL 级别 | partial |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ✗ Not applicable |
| 框架兼容 | recharts\|chartjs\|d3 |
