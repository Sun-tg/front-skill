# Interactive Product Demo · 视觉令牌

## 色板

主色：Primary brand, interface colors matching product, demo highlight colors for interactive elements

辅色：Product UI colors, tutorial step colors (numbered progression), hover state indicators

## 设计变量

```css
:root {
  --video-aspect-ratio: 16/9;
  --overlay-bg: rgba(0,0,0,0.7);
  --step-indicator-size: 32px;
  --play-button-size: 80px;
  --transition-duration: 300ms;
}
```

## 材质与动效

Product animation playback, step progression animations, hover reveal effects, smooth zoom on interaction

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
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ Very High |
| 框架兼容 | tailwind\|bootstrap |
