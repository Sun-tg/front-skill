# Swiss Modernism 2.0 · 视觉令牌

## 色值

`#000000` `#FFFFFF` `#F5F5F5`

## 色板

主色：#000000, #FFFFFF, #F5F5F5, single vibrant accent only

辅色：Minimal secondary, accent for emphasis only, no gradients

## 设计变量

```css
:root {
  --grid-columns: 12;
  --grid-gap: 1rem;
  --base-unit: 8px;
  --font-primary: Inter;
  --color-text: #000000;
  --color-bg: #FFFFFF;
  --accent: single vibrant;
}
```

## 材质与动效

display: grid, grid-template-columns: repeat(12 1fr), gap: 1rem, mathematical ratios, clear hierarchy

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
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|bootstrap\|foundation |
