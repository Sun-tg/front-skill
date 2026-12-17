# Dimensional Layering · 视觉令牌

## 色值

`#FFFFFF` `#F5F5F5` `#E0E0E0`

## 色板

主色：Neutral base (#FFFFFF, #F5F5F5, #E0E0E0) + brand accent for elevated elements

辅色：Shadow variations (sm/md/lg/xl), elevation colors, highlight colors for top layers

## 设计变量

```css
:root {
  --elevation-1: 0 1px 3px rgba(0,0,0,0.1);
  --elevation-2: 0 4px 6px rgba(0,0,0,0.1);
  --elevation-3: 0 10px 20px rgba(0,0,0,0.1);
  --elevation-4: 0 20px 40px rgba(0,0,0,0.15);
  --blur-amount: 8px;
}
```

## 材质与动效

z-index stacking, box-shadow elevation (4 levels), transform: translateZ(), backdrop-filter, parallax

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
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|mui\|chakra |
