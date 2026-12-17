# HUD / Sci-Fi FUI · 视觉令牌

## 色值

`#00FFFF` `#0080FF` `#FF0000` `#333333`

## 色板

主色：Neon Cyan #00FFFF, Holographic Blue #0080FF, Alert Red #FF0000

辅色：Transparent Black, Grid Lines #333333

## 设计变量

```css
:root {
  --hud-color: #00FFFF;
  --bg-color: rgba(0,10,20,0.9);
  --line-width: 1px;
  --glow: 0 0 5px;
  --font: monospace;
}
```

## 材质与动效

Glow effects, scanning animations, ticker text, blinking markers, fine line drawing

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 首选模式 | auto |
| RTL 级别 | caveats |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ✗ Low |
| 框架兼容 | react\|canvas |
