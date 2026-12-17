# Feature-Rich Showcase · 视觉令牌

## 色板

主色：Primary brand, bright secondary colors for feature cards, contrasting accent for CTAs

辅色：Supporting colors for: benefits (green), problems (red/orange), features (blue/purple), social proof (neutral)

## 设计变量

```css
:root {
  --card-padding: 2rem;
  --card-radius: 12px;
  --icon-size: 48px;
  --grid-gap: 2rem;
  --section-padding: 4rem 0;
  --hover-transform: translateY(-4px);
}
```

## 材质与动效

Card hover effects (lift/scale), icon animations on scroll, feature toggle animations, smooth section transitions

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
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|bootstrap |
