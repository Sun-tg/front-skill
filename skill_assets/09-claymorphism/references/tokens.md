# Claymorphism · 视觉令牌

## 色值

`#FDBCB4` `#ADD8E6` `#98FF98` `#E6E6FA`

## 色板

主色：Pastel: Soft Peach #FDBCB4, Baby Blue #ADD8E6, Mint #98FF98, Lilac #E6E6FA, light BG

辅色：Soft gradients (pastel-to-pastel), light/dark variations (20-30%), gradient subtle

## 设计变量

```css
:root {
  --border-radius: 20px;
  --border-width: 3-4px;
  --shadow-inner: inset -2px -2px 8px;
  --shadow-outer: 4px 4px 8px;
  --color-palette: pastels;
  --animation: bounce;
}
```

## 材质与动效

Inner+outer shadows (subtle, no hard lines), soft press (200ms ease-out), fluffy elements, smooth transitions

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
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|css-in-js |
