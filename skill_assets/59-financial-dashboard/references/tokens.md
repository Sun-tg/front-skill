# Financial Dashboard · 视觉令牌

## 色值

`#22C55E` `#EF4444` `#003366` `#F3F4F6`

## 色板

主色：Financial colors: profit (green #22C55E), loss (red #EF4444), neutral (grey), trust (dark blue #003366)

辅色：Revenue highlight (green), expenses (red), budget variance (orange/red), balance (grey), accuracy (blue)

## 设计变量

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

## 材质与动效

Number animations (count-up), trend direction indicators, percentage change animations, profit/loss color transitions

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
