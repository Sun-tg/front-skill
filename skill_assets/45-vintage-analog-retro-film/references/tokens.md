# Vintage Analog / Retro Film · 视觉令牌

## 色值

`#F5E6C8` `#D4A574` `#4A7B7C` `#E8B4B8`

## 色板

主色：Faded Cream #F5E6C8, Warm Sepia #D4A574, Muted Teal #4A7B7C, Soft Pink #E8B4B8

辅色：Grain overlays, light leak oranges, shadow blues, vintage paper tones, desaturated accents

## 设计变量

```css
:root {
  --sepia-amount: 20%;
  --contrast: 1.1;
  --saturation: 0.8;
  --grain-opacity: 0.15;
  --light-leak-color: rgba(255,200,100,0.2);
  --warm-tint: #F5E6C8;
}
```

## 材质与动效

Film grain overlay, VHS tracking effect, polaroid shake, fade-in transitions, light leak animations

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 首选模式 | auto |
| RTL 级别 | full |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | custom\|canvas |
