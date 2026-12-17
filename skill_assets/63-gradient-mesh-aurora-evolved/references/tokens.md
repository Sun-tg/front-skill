# Gradient Mesh / Aurora Evolved · 视觉令牌

## 色值

`#00FFFF` `#FF00FF` `#FFFF00` `#0066FF` `#00FF66`

## 色板

主色：Multi-stop gradients: Cyan #00FFFF, Magenta #FF00FF, Yellow #FFFF00, Blue #0066FF, Green #00FF66

辅色：Complementary mesh points, smooth color transitions, iridescent overlays, chromatic shifts

## 设计变量

```css
:root {
  --mesh-color-1: #00FFFF;
  --mesh-color-2: #FF00FF;
  --mesh-color-3: #FFFF00;
  --mesh-color-4: #00FF66;
  --flow-duration: 10s;
  --shimmer-intensity: 0.3;
}
```

## 材质与动效

CSS mesh-gradient (experimental), SVG gradients, canvas gradients, smooth color morphing, flowing animation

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
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | css\|svg\|canvas |
