# Bento Grids (Legacy) · 视觉令牌

## 色值

`#F5F5F7` `#FFFFFF` `#1D1D1F`

## 色板

主色：Off-white #F5F5F7, Clean White #FFFFFF, Text #1D1D1F

辅色：Subtle accents, soft shadows, blurred backdrops

## 设计变量

```css
:root {
  --grid-gap: 20px;
  --card-radius: 24px;
  --card-bg: #FFFFFF;
  --page-bg: #F5F5F7;
  --shadow: soft;
}
```

## 材质与动效

Hover scale (1.02), soft shadow expansion, smooth layout shifts, content reveal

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
| 框架兼容 | css-grid\|tailwind |
