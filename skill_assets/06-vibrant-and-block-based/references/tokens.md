# Vibrant & Block-based · 视觉令牌

## 色值

`#39FF14` `#BF00FF` `#FF1493` `#00FFFF` `#FFAA00` `#FF7F00` `#FF006E` `#CCFF00`

## 色板

主色：Neon Green #39FF14, Electric Purple #BF00FF, Vivid Pink #FF1493, Bright Cyan #00FFFF, Sunburst #FFAA00

辅色：Complementary: Orange #FF7F00, Shocking Pink #FF006E, Lime #CCFF00, triadic schemes

## 设计变量

```css
:root {
  --block-gap: 48px;
  --typography-size: 32px+;
  --color-palette: 4-6 vibrant colors;
  --animation: continuous pattern;
  --contrast-ratio: 7:1+;
}
```

## 材质与动效

Large sections (48px+ gaps), animated patterns, bold hover (color shift), scroll-snap, large type (32px+), 200-300ms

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
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|chakra\|styled-components |
