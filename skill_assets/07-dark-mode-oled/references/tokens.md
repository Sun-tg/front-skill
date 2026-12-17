# Dark Mode (OLED) · 视觉令牌

## 色值

`#000000` `#121212` `#0A0E27` `#39FF14` `#0080FF` `#FFD700` `#BF00FF` `#FFFFFF` `#E0E0E0`

## 色板

主色：Deep Black #000000, Dark Grey #121212, Midnight Blue #0A0E27

辅色：Vibrant accents: Neon Green #39FF14, Electric Blue #0080FF, Gold #FFD700, Plasma Purple #BF00FF

## 设计变量

```css
:root {
  --bg-black: #000000;
  --bg-dark-grey: #121212;
  --text-primary: #FFFFFF;
  --accent-neon: neon colors;
  --glow-effect: minimal;
  --oled-optimized: true;
}
```

## 材质与动效

Minimal glow (text-shadow: 0 0 10px), dark-to-light transitions, low white emission, high readability, visible focus

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | not-recommended |
| 深色模式 | supported |
| 首选模式 | auto |
| RTL 级别 | full |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ◐ Low |
| 框架兼容 | tailwind\|mui\|chakra |
