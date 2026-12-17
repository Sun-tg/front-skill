# 3D Product Preview · 视觉令牌

## 色值

`#E8E8E8` `#FFFFFF` `#F5F5F5` `#3B82F6`

## 色板

主色：Product-dependent, neutral backgrounds: Soft Grey #E8E8E8, Pure White #FFFFFF

辅色：Shadow gradients, reflection planes, environment lighting colors, accent highlights

## 设计变量

```css
:root {
  --canvas-bg: #F5F5F5;
  --hotspot-color: #3B82F6;
  --loading-spinner: primary;
  --rotation-speed: 0.5;
  --zoom-min: 0.5;
  --zoom-max: 2;
}
```

## 材质与动效

Drag-to-rotate, pinch-to-zoom, spin animation, AR placement, material switching, smooth orbit controls

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | conditional |
| 深色模式 | conditional |
| 首选模式 | auto |
| RTL 级别 | partial |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:high\|drivers:animation,large-images |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ✓ Very High |
| 框架兼容 | threejs\|model-viewer\|spline |
