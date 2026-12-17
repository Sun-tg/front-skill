# Data-Dense Dashboard · 视觉令牌

## 色值

`#F5F5F5` `#333333` `#22C55E` `#F59E0B` `#EF4444`

## 色板

主色：Neutral primary (light grey/white #F5F5F5), data colors (blue/green/red), dark text #333333

辅色：Chart colors: success (green #22C55E), warning (amber #F59E0B), alert (red #EF4444), neutral (grey)

## 设计变量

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

## 材质与动效

Hover tooltips, chart zoom on click, row highlighting on hover, smooth filter animations, data loading spinners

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
