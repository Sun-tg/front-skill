# Tactile Digital / Deformable UI · 视觉令牌

## 色值

`#C0C0C0` `#FF9ECD` `#87CEEB`

## 色板

主色：Gradient metallics, Chrome Silver #C0C0C0, Jelly Pink #FF9ECD, Soft Blue #87CEEB

辅色：Glossy highlights, shadow depth, reflection effects, material-specific colors

## 设计变量

```css
:root {
  --press-scale: 0.95;
  --bounce-duration: 400ms;
  --spring-stiffness: 300;
  --spring-damping: 20;
  --material-glossy: linear-gradient(135deg, white 0%, transparent 60%);
  --depth-shadow: 0 10px 30px rgba(0,0,0,0.2);
}
```

## 材质与动效

Press deformation (scale + squish), bounce-back (cubic-bezier), material response, haptic-like feedback, spring physics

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
| 转化导向 | ✓ Very High |
| 框架兼容 | framer-motion\|react-spring\|gsap |
