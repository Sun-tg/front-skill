# Editorial Grid / Magazine · 视觉令牌

## 色值

`#000000` `#FFFFFF`

## 色板

主色：High contrast: Black #000000, White #FFFFFF, accent brand color

辅色：Muted supporting, pull quote highlights, byline colors, section dividers

## 设计变量

```css
:root {
  --grid-cols: asymmetric;
  --body-font: Georgia/Merriweather;
  --heading-font: bold sans;
  --drop-cap-size: 4em;
  --pull-quote-size: 1.5em;
  --column-gap: 2rem;
}
```

## 材质与动效

Smooth scroll, reveal on scroll, parallax images, text animations, page-flip transitions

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
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ Medium |
| 框架兼容 | css-grid\|tailwind |
