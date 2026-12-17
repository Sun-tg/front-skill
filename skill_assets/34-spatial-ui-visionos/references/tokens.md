# Spatial UI (VisionOS) · 视觉令牌

## 色值

`#FFFFFF`

## 色板

主色：Frosted Glass #FFFFFF (15-30% opacity), System White

辅色：Vibrant system colors for active states, deep shadows for depth

## 设计变量

```css
:root {
  --glass-bg: rgba(255,255,255,0.2);
  --glass-blur: 40px;
  --glass-saturate: 180%;
  --window-radius: 24px;
  --depth-shadow: 0 8px 32px rgba(0,0,0,0.1);
  --focus-scale: 1.02;
}
```

## 材质与动效

Parallax depth, dynamic lighting response, gaze-hover effects, smooth scale on focus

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
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | swiftui\|custom |
