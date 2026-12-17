# Vaporwave · 视觉令牌

## 色值

`#FF71CE` `#01CDFE` `#05FFA1` `#B967FF`

## 色板

主色：#FF71CE (Pink), #01CDFE (Cyan), #05FFA1 (Mint), #B967FF (Purple)

辅色：Sunset gradients, glitch overlays, VHS effects, neon accents, pastel variations

## 设计变量

```css
:root {
  --vapor-pink: #FF71CE;
  --vapor-cyan: #01CDFE;
  --vapor-mint: #05FFA1;
  --vapor-purple: #B967FF;
  --grid-color: rgba(255,255,255,0.1);
  --glow-intensity: 15px;
}
```

## 材质与动效

text-shadow glow, linear-gradient, filter: hue-rotate(), glitch animations, retro scan lines

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 首选模式 | dark |
| RTL 级别 | full |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ◐ Medium |
| 框架兼容 | tailwind\|css-in-js |
