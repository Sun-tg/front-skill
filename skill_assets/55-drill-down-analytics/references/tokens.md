# Drill-Down Analytics · 视觉令牌

## 色板

主色：Primary brand, breadcrumb colors, drill-level indicator colors, hierarchy depth colors

辅色：Drill-down path indicator colors, level-specific colors, highlight colors for selected level, transition colors

## 设计变量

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

## 材质与动效

Drill-down expand animations, breadcrumb click transitions, smooth detail reveal, level change smooth, data reload animation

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
