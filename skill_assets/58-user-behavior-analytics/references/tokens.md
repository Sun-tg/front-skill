# User Behavior Analytics · 视觉令牌

## 色值

`#3B82F6`

## 色板

主色：Funnel stage colors: high engagement (green), drop-off (red), conversion (blue), user flow arrows (grey)

辅色：Stage completion colors (success), abandonment colors (warning), engagement levels (gradient), cohort colors

## 设计变量

```css
:root {
  --funnel-width: 100%;
  --stage-colors: gradient;
  --flow-opacity: 0.6;
  --cohort-cell-size: 40px;
  --retention-line-color: #3B82F6;
  --engagement-scale: 5 levels;
}
```

## 材质与动效

Funnel animation (fill-down), flow diagram animations (connection draw), conversion pulse, engagement bar fill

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
| 移动端 | adaptable |
| 转化导向 | ✗ Not applicable |
| 框架兼容 | recharts\|chartjs\|d3 |
