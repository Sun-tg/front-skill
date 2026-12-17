# Minimalism & Swiss Style · 视觉令牌

## 色值

`#000000` `#FFFFFF` `#F5F1E8` `#808080` `#B38B6D`

## 色板

主色：Monochromatic, Black #000000, White #FFFFFF

辅色：Neutral (Beige #F5F1E8, Grey #808080, Taupe #B38B6D), Primary accent

## 设计变量

```css
:root {
  --spacing: 2rem;
  --border-radius: 0px;
  --font-weight: 400-700;
  --shadow: none;
  --accent-color: single primary only;
}
```

## 材质与动效

Subtle hover (200-250ms), smooth transitions, sharp shadows if any, clear type hierarchy, fast loading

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
| 转化导向 | ◐ Medium |
| 框架兼容 | tailwind\|bootstrap\|mui |
