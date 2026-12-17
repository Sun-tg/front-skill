# Heat Map & Heatmap Style · 视觉令牌

## 色值

`#0080FF` `#FF0000` `#FFFFFF`

## 色板

主色：Gradient scale: Cool (blue #0080FF) to hot (red #FF0000), neutral middle (white/yellow)

辅色：Support gradients: Light (cool blue) to dark (warm red), divergent for positive/negative data, monochromatic options

## 设计变量

```css
:root {
  --heatmap-cool: #0080FF;
  --heatmap-neutral: #FFFFFF;
  --heatmap-hot: #FF0000;
  --cell-size: 24px;
  --legend-width: 200px;
  --tooltip-bg: rgba(0,0,0,0.9);
}
```

## 材质与动效

Color gradient transitions on data change, cell highlighting on hover, tooltip reveal on click, smooth color animation

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 首选模式 | auto |
| RTL 级别 | full |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ✗ Not applicable |
| 框架兼容 | recharts\|chartjs\|d3 |
