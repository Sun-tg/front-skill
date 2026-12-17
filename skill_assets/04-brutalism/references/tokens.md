# Brutalism · 视觉令牌

## 色值

`#FF0000` `#0000FF` `#FFFF00` `#000000` `#FFFFFF` `#00FF00` `#FF00FF`

## 色板

主色：Primary: Red #FF0000, Blue #0000FF, Yellow #FFFF00, Black #000000, White #FFFFFF

辅色：Limited: Neon Green #00FF00, Hot Pink #FF00FF, minimal secondary

## 设计变量

```css
:root {
  --border-radius: 0px;
  --transition-duration: 0s;
  --font-weight: 700-900;
  --colors: primary only;
  --border-style: visible;
  --grid-visible: true;
}
```

## 材质与动效

No smooth transitions (instant), sharp corners (0px), bold typography (700+), visible grid, large blocks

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
| 移动端 | conditional |
| 转化导向 | ✗ Low |
| 框架兼容 | tailwind\|bootstrap |
