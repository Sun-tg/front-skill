# Motion-Driven · 视觉令牌

## 色值

`#22C55E` `#EF4444`

## 色板

主色：Bold colors emphasize movement, high contrast animated, dynamic gradients, accent action colors

辅色：Transitional states, success (Green #22C55E), error (Red #EF4444), neutral feedback

## 设计变量

```css
:root {
  --animation-duration: 300-400ms;
  --parallax-layers: 5;
  --scroll-behavior: smooth;
  --gpu-accelerated: true;
  --entrance-animation: true;
  --page-transition: smooth;
}
```

## 材质与动效

Scroll anim (Intersection Observer), hover (300-400ms), entrance, parallax (3-5 layers), page transitions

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
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | gsap\|framer-motion |
