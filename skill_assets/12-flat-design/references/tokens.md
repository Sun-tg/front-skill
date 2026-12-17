# Flat Design · 视觉令牌

## 色板

主色：Solid bright: Red, Orange, Blue, Green, limited palette (4-6 max)

辅色：Complementary colors, muted secondaries, high saturation, clean accents

## 设计变量

```css
:root {
  --shadow: none;
  --color-palette: 4-6 solid;
  --border-radius: 2px;
  --gradient: none;
  --icons: simplified SVG;
  --animation: minimal 150-200ms;
}
```

## 材质与动效

No gradients/shadows, simple hover (color/opacity shift), fast loading, clean transitions (150-200ms ease), minimal icons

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
| 框架兼容 | tailwind\|bootstrap\|mui |
