# Neubrutalism · 视觉令牌

## 色值

`#FFEB3B` `#FF5252` `#2196F3` `#000000` `#FFDB58` `#FF6B6B` `#4ECDC4`

## 色板

主色：#FFEB3B (Yellow), #FF5252 (Red), #2196F3 (Blue), #000000 (Black borders)

辅色：Limited accent colors, high contrast combinations, no gradients allowed

## 设计变量

```css
:root {
  --border-width: 3px;
  --shadow-offset: 4px;
  --shadow-color: #000;
  --colors: high saturation;
  --font: bold sans;
}
```

## 材质与动效

box-shadow: 4px 4px 0 #000, border: 3px solid #000, no gradients, sharp corners (0px), bold typography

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
| 框架兼容 | tailwind\|bootstrap |
