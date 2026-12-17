# Skeuomorphism · 视觉令牌

## 色板

主色：Rich realistic: wood, leather, metal colors, detailed gradients (8-12 stops), metallic effects

辅色：Realistic lighting gradients, shadow variations (30-50% darker), texture overlays, material colors

## 设计变量

```css
:root {
  --gradient-stops: 8-12;
  --texture-overlay: noise+grain;
  --shadow-layers: 3+;
  --animation-duration: 300-500ms;
  --depth-effect: pronounced;
  --tactile: true;
}
```

## 材质与动效

Realistic shadows (layers), depth (perspective), texture details (noise, grain), realistic animations (300-500ms)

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
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | not-recommended |
| 转化导向 | ◐ Medium |
| 框架兼容 | css-in-js\|custom |
