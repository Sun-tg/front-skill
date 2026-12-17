---
name: 34-spatial-ui-visionos
description: "空间界面（Spatial UI (VisionOS)）。磨砂玻璃面板、32px 圆角、深度与光线层次。适用于 Spatial computing apps, VR/AR interfaces, immersive media, futuristic dashboards；不用于 Text-heavy documents, high-contrast requirements, non-3D capable devices。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Spatial UI (VisionOS) · 空间界面

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2024 Spatial Era |
| 复杂度 | High |
| 关键词 | Glass, depth, immersion, spatial, translucent, gaze, gesture, apple, vision-pro |
| 适用 | Spatial computing apps, VR/AR interfaces, immersive media, futuristic dashboards |
| 不适用 | Text-heavy documents, high-contrast requirements, non-3D capable devices |
| 别名 | Spatial UI |

## 配色

主色：Frosted Glass #FFFFFF (15-30% opacity), System White

辅色：Vibrant system colors for active states, deep shadows for depth

可直接取用的色值：`#FFFFFF`

## 设计令牌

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

## 效果与动效

Parallax depth, dynamic lighting response, gaze-hover effects, smooth scale on focus

## 实现清单

- Glass effect visible
- Depth layers clear
- Hover states defined
- Colors vibrant on active
- Floating feel achieved
- Contrast maintained

## CSS 关键字

```text
backdrop-filter: blur(40px) saturate(180%), background: rgba(255,255,255,0.2), border-radius: 24px, box-shadow: 0 8px 32px rgba(0,0,0,0.1), transform: scale on focus, depth via shadows
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | swiftui\|custom |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a VisionOS-style spatial interface. Use: frosted glass panels, depth layers, translucent backgrounds (15-30% opacity), vibrant colors for active states, gaze-hover effects, floating windows, immersive feel.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
