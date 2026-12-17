# Comparative Analysis Dashboard · 视觉令牌

## 色值

`#22C55E` `#EF4444` `#6B7280`

## 色板

主色：Comparison colors: primary (blue), comparison (orange/purple), delta indicator (green/red)

辅色：Winning metric color (green), losing metric color (red), neutral comparison (grey), benchmark colors

## 设计变量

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

## 材质与动效

Comparison bar animations (grow to value), delta indicator animations (direction arrows), highlight on compare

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
