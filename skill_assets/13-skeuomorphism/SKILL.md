---
name: 13-skeuomorphism
description: "拟物化（Skeuomorphism）。木纹皮革金属、多重渐变、物理投影。适用于 Legacy apps, gaming, immersive storytelling, premium products, luxury, realistic simulations, education；不用于 Modern enterprise, critical accessibility, low-performance, web (use Flat/Modern)。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Skeuomorphism · 拟物化

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2007-2012 iOS |
| 复杂度 | High |
| 关键词 | Realistic, texture, depth, 3D appearance, real-world metaphors, shadows, gradients, tactile, detailed, material |
| 适用 | Legacy apps, gaming, immersive storytelling, premium products, luxury, realistic simulations, education |
| 不适用 | Modern enterprise, critical accessibility, low-performance, web (use Flat/Modern) |

## 配色

主色：Rich realistic: wood, leather, metal colors, detailed gradients (8-12 stops), metallic effects

辅色：Realistic lighting gradients, shadow variations (30-50% darker), texture overlays, material colors

## 设计令牌

```css
:root {
  --gradient-stops: 8-12;
  --texture-overlay: noise+grain;
  --shadow-layers: 3+;
  --animation-duration: 300-500ms;
  --depth-effect: pronounced;
  --tactile: true;
}
```

## 效果与动效

Realistic shadows (layers), depth (perspective), texture details (noise, grain), realistic animations (300-500ms)

## 实现清单

- Realistic textures applied
- Complex gradients 8-12 stops
- Multi-layer shadows
- Texture overlays present
- Tactile animations smooth
- Depth effect pronounced

## CSS 关键字

```text
background: complex gradient (8-12 stops), box-shadow: realistic multi-layer, background-image: texture overlay (noise, grain), filter: drop-shadow, transform: scale on press (300-500ms)
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | conditional |
| 深色模式 | conditional |
| 性能 | cost:high\|drivers:animation,large-images |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | not-recommended |
| 转化导向 | ◐ Medium |
| 框架兼容 | css-in-js\|custom |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a realistic, textured interface with 3D depth, real-world metaphors (leather, wood, metal), complex gradients (8-12 stops), realistic shadows, grain/texture overlays, tactile press animations. Perfect for premium/luxury products.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
