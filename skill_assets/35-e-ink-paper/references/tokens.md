# E-Ink / Paper · 视觉令牌

## 色值

`#FDFBF7` `#F5F5F5` `#1A1A1A` `#4A4A4A` `#FFFF00` `#E0E0E0`

## 色板

主色：Off-White #FDFBF7, Paper White #F5F5F5, Ink Black #1A1A1A

辅色：Pencil Grey #4A4A4A, Highlighter Yellow #FFFF00 (accent)

## 设计变量

```css
:root {
  --paper-bg: #FDFBF7;
  --ink-color: #1A1A1A;
  --pencil-grey: #4A4A4A;
  --border-color: #E0E0E0;
  --font-reading: Georgia;
  --transition: none;
}
```

## 材质与动效

No motion blur, distinct page turns, grain/noise texture, sharp transitions (no fade)

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | not-recommended |
| 首选模式 | auto |
| RTL 级别 | full |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ Medium |
| 框架兼容 | tailwind\|css |
