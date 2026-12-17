# Neumorphism · 视觉令牌

## 色值

`#C8E0F4` `#F5E0E8` `#E8E8E8` `#F5F5F5`

## 色板

主色：Light pastels: Soft Blue #C8E0F4, Soft Pink #F5E0E8, Soft Grey #E8E8E8

辅色：Tints/shades (±30%), gradient subtlety, color harmony

## 设计变量

```css
:root {
  --border-radius: 14px;
  --shadow-soft-1: -5px -5px 15px;
  --shadow-soft-2: 5px 5px 15px;
  --color-light: #F5F5F5;
  --color-primary: single pastel;
}
```

## 材质与动效

Soft box-shadow (multiple: -5px -5px 15px, 5px 5px 15px), smooth press (150ms), inner subtle shadow

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 首选模式 | auto |
| RTL 级别 | full |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ◐ Medium |
| 框架兼容 | tailwind\|css-in-js |
