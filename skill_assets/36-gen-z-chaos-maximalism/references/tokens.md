# Gen Z Chaos / Maximalism · 视觉令牌

## 色值

`#FF00FF` `#00FF00` `#FFFF00` `#0000FF`

## 色板

主色：Clashing Brights: #FF00FF, #00FF00, #FFFF00, #0000FF

辅色：Gradients, rainbow, glitch, noise, heavily saturated mix

## 设计变量

```css
:root {
  --chaos-pink: #FF00FF;
  --chaos-green: #00FF00;
  --chaos-yellow: #FFFF00;
  --chaos-blue: #0000FF;
  --jitter-amount: 5deg;
  --saturate: 150%;
}
```

## 材质与动效

Marquee scrolls, jitter, sticker layering, GIF overload, random placement, drag-and-drop

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 首选模式 | auto |
| RTL 级别 | partial |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:high\|drivers:animation,large-images |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ✓ High (Viral) |
| 框架兼容 | css-in-js |
