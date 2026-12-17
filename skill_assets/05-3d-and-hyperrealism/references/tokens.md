# 3D & Hyperrealism · 视觉令牌

## 色值

`#001F3F` `#228B22` `#800020` `#FFD700` `#C0C0C0`

## 色板

主色：Deep Navy #001F3F, Forest Green #228B22, Burgundy #800020, Gold #FFD700, Silver #C0C0C0

辅色：Complex gradients (5-10 stops), realistic lighting, shadow variations (20-40% darker)

## 设计变量

```css
:root {
  --perspective: 1000px;
  --parallax-layers: 5;
  --lighting-intensity: realistic;
  --shadow-depth: 20-40%;
  --animation-duration: 300-400ms;
}
```

## 材质与动效

WebGL/Three.js 3D, realistic shadows (layers), physics lighting, parallax (3-5 layers), smooth 3D (300-400ms)

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | conditional |
| 深色模式 | conditional |
| 首选模式 | auto |
| RTL 级别 | full |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:high\|drivers:animation,large-images |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | not-recommended |
| 转化导向 | ◐ Medium |
| 框架兼容 | threejs\|react-three-fiber\|custom |
