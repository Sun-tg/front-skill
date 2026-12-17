# Real-Time Monitoring · 视觉令牌

## 色值

`#FF0000` `#FFA500` `#22C55E` `#DC2626`

## 色板

主色：Alert colors: critical (red #FF0000), warning (orange #FFA500), normal (green #22C55E), updating (blue animation)

辅色：Status indicator colors, chart line colors varying by metric, streaming data highlight colors

## 设计变量

```css
:root {
  --pulse-animation: pulse 2s infinite;
  --alert-z-index: 1000;
  --live-indicator: #22C55E;
  --critical-color: #DC2626;
  --update-interval: 5s;
  --toast-duration: 5s;
}
```

## 材质与动效

Real-time chart animations, alert pulse/glow, status indicator blink animation, smooth data stream updates, loading effect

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
