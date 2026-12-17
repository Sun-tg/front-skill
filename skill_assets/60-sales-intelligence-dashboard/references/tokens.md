# Sales Intelligence Dashboard · 视觉令牌

## 色值

`#E5E7EB` `#FFD700` `#C0C0C0` `#CD7F32`

## 色板

主色：Sales colors: won (green), lost (red), in-progress (blue), blocked (orange), quota met (gold), quota missed (grey)

辅色：Pipeline stage colors, rep performance colors, quota achievement colors, forecast accuracy colors

## 设计变量

```css
:root {
  --pipeline-colors: stage gradient;
  --gauge-track: #E5E7EB;
  --gauge-fill: primary;
  --rank-1-color: #FFD700;
  --rank-2-color: #C0C0C0;
  --rank-3-color: #CD7F32;
}
```

## 材质与动效

Deal movement animations, metric updates, leaderboard ranking changes, gauge needle movements, status change highlights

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
| 框架兼容 | recharts\|chartjs |
