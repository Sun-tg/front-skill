# Pixel Art · 视觉令牌

## 色值

`#000000`

## 色板

主色：Primary colors (NES Palette), brights, limited palette

辅色：Black outlines, shading via dithering or block colors

## 设计变量

```css
:root {
  --pixel-size: 4px;
  --font: pixel font;
  --border-style: pixel-shadow;
  --anti-alias: none;
}
```

## 材质与动效

Frame-by-frame sprite animation, blinking cursor, instant transitions, marquee text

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
| 转化导向 | ◐ Medium |
| 框架兼容 | custom\|canvas |
