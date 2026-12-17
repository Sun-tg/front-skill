# Aurora UI · 视觉令牌

## 色值

`#0080FF` `#FF1493` `#00FFFF`

## 色板

主色：Complementary: Blue-Orange, Purple-Yellow, Electric Blue #0080FF, Magenta #FF1493, Cyan #00FFFF

辅色：Smooth transitions (Blue→Purple→Pink→Teal), iridescent effects, blend modes (screen, multiply)

## 设计变量

```css
:root {
  --gradient-colors: complementary pairs;
  --animation-duration: 8-12s;
  --blend-mode: screen;
  --color-saturation: 1.2;
  --effect: iridescent;
  --loop-smooth: true;
}
```

## 材质与动效

Large flowing CSS/SVG gradients, subtle 8-12s animations, depth via color layering, smooth morph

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
| 框架兼容 | tailwind\|css-in-js |
