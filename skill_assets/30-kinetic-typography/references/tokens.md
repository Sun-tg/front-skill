# Kinetic Typography · 视觉令牌

## 色板

主色：Flexible - high contrast recommended, bold colors for emphasis, animation-friendly palette

辅色：Accent colors for emphasis, transition colors, gradient text fills

## 设计变量

```css
:root {
  --text-animation-duration: 1s;
  --letter-delay: 0.05s;
  --typing-speed: 100ms;
  --gradient-text: linear-gradient(90deg, #color1, #color2);
  --morph-duration: 0.5s;
}
```

## 材质与动效

@keyframes text animation, typing effect, background-clip: text, GSAP ScrollTrigger, split text

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 首选模式 | auto |
| RTL 级别 | caveats |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ Very High |
| 框架兼容 | gsap\|framer-motion |
