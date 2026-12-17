# Biomimetic / Organic 2.0 · 视觉令牌

## 色值

`#FF9999` `#00FF41` `#001E3C` `#FF7F50` `#00FFFF`

## 色板

主色：Cellular Pink #FF9999, Chlorophyll Green #00FF41, Bioluminescent Blue

辅色：Deep Ocean #001E3C, Coral #FF7F50, Organic gradients

## 设计变量

```css
:root {
  --cellular-pink: #FF9999;
  --chlorophyll: #00FF41;
  --bioluminescent: #00FFFF;
  --breathing-duration: 4s;
  --morph-ease: cubic-bezier(0.4, 0, 0.2, 1);
  --organic-blur: 20px;
}
```

## 材质与动效

Breathing animations, fluid morphing, generative growth, physics-based movement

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
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | canvas\|webgl |
