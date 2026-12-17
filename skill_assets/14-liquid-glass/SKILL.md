---
name: 14-liquid-glass
description: "液态玻璃（Liquid Glass）。随内容变色的材质、高光边缘、流体折射。适用于 Apple-platform navigation, controls, and system-aligned app chrome；不用于 content layers, dense reading surfaces, or custom effects without accessibility fallbacks。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Liquid Glass · 液态玻璃

## 定位

| 项 | 值 |
|---|---|
| 类型 | Platform/Material |
| 状态 | active |
| 起源 | Apple platforms, 2025 |
| 复杂度 | High |
| 关键词 | dynamic material, optical glass, translucency, lensing, refraction, fluid morphing, system navigation |
| 适用 | Apple-platform navigation, controls, and system-aligned app chrome |
| 不适用 | content layers, dense reading surfaces, or custom effects without accessibility fallbacks |
| 别名 | Apple Liquid Glass |

## 配色

主色：Adaptive translucent material derived from surrounding content; use color judiciously

辅色：Semantic content and system tint colors; preserve legibility and hierarchy

## 设计令牌

```css
:root {
  --material-role: navigation-controls;
  --translucency: adaptive;
  --tint: semantic;
  --reduced-transparency-fallback: opaque;
  --motion: platform-aligned;
}
```

## 效果与动效

Lensing and refraction, adaptive translucency, and fluid morph transitions aligned to Apple platform behavior

## 实现清单

- Use for navigation and controls
- Keep content on a separate layer
- Apply color judiciously
- Test reduced transparency
- Test reduced motion
- Verify text and control contrast

## CSS 关键字

```text
platform material, adaptive translucency, lensing, refraction, reduced transparency, reduced motion
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ◐ Medium |
| 框架兼容 | swiftui\|uikit\|appkit |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Apply Apple Liquid Glass sparingly to navigation and controls. Use dynamic translucent material, lensing, and fluid transitions while keeping content clear. Respect reduced transparency and reduced motion settings.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
