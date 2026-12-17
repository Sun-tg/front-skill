# Executive Dashboard · 视觉令牌

## 色值

`#22C55E` `#F59E0B` `#EF4444`

## 色板

主色：Brand colors, professional palette (blue/grey/white), accent for KPIs, red for alerts/concerns

辅色：KPI highlight colors: positive (green), negative (red), neutral (grey), trend arrow colors

## 设计变量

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

## 材质与动效

KPI value animations (count-up), trend arrow direction animations, metric card hover lift, alert pulse effect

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
| 移动端 | not-recommended |
| 转化导向 | ✗ Not applicable |
| 框架兼容 | recharts\|chartjs\|d3 |
