# Liquid Glass · 视觉令牌

## 色板

主色：Adaptive translucent material derived from surrounding content; use color judiciously

辅色：Semantic content and system tint colors; preserve legibility and hierarchy

## 设计变量

```css
:root {
  --material-role: navigation-controls;
  --translucency: adaptive;
  --tint: semantic;
  --reduced-transparency-fallback: opaque;
  --motion: platform-aligned;
}
```

## 材质与动效

Lensing and refraction, adaptive translucency, and fluid morph transitions aligned to Apple platform behavior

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
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ◐ Medium |
| 框架兼容 | swiftui\|uikit\|appkit |
