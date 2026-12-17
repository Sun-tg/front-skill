# Bento Box Grid · 视觉令牌

## 色值

`#FFFFFF` `#F5F5F5` `#F5F5F7`

## 色板

主色：Neutral base + brand accent, #FFFFFF, #F5F5F5, brand primary

辅色：Subtle gradients, shadow variations, accent highlights for interactive cards

## 设计变量

```css
:root {
  --grid-gap: 16px;
  --card-radius: 24px;
  --card-bg: #FFFFFF;
  --page-bg: #F5F5F7;
  --shadow: 0 4px 6px rgba(0,0,0,0.05);
  --hover-scale: 1.02;
}
```

## 材质与动效

grid-template with varied spans, rounded-xl (16px), subtle shadows, hover scale (1.02), smooth transitions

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
| 框架兼容 | tailwind\|css-grid |
