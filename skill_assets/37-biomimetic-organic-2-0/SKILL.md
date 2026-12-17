---
name: 37-biomimetic-organic-2-0
description: "仿生有机 2.0（Biomimetic / Organic 2.0）。细胞结构、生物荧光色、圆润膜面。适用于 Sustainability tech, biotech, advanced health, meditation, generative art platforms；不用于 Standard SaaS, data grids, strict corporate, accounting。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Biomimetic / Organic 2.0 · 仿生有机 2.0

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2024+ Generative |
| 复杂度 | High |
| 关键词 | Nature-inspired, cellular, fluid, breathing, generative, algorithms, life-like |
| 适用 | Sustainability tech, biotech, advanced health, meditation, generative art platforms |
| 不适用 | Standard SaaS, data grids, strict corporate, accounting |
| 别名 | Biomimetic/Organic 2.0 |

## 配色

主色：Cellular Pink #FF9999, Chlorophyll Green #00FF41, Bioluminescent Blue

辅色：Deep Ocean #001E3C, Coral #FF7F50, Organic gradients

可直接取用的色值：`#FF9999` `#00FF41` `#001E3C` `#FF7F50` `#00FFFF`

## 设计令牌

```css
:root {
  --cellular-pink: #FF9999;
  --chlorophyll: #00FF41;
  --bioluminescent: #00FFFF;
  --breathing-duration: 4s;
  --morph-ease: cubic-bezier(0.4, 0, 0.2, 1);
  --organic-blur: 20px;
}
```

## 效果与动效

Breathing animations, fluid morphing, generative growth, physics-based movement

## 实现清单

- Organic shapes present
- Animations feel alive
- Generative elements
- Performance monitored
- Mobile fallback
- Accessibility alt content

## CSS 关键字

```text
SVG morphing (SMIL or GSAP), canvas for generative, animation: breathing (scale pulse), filter: blur for organic, clip-path for cellular, WebGL for advanced, physics libraries
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | canvas\|webgl |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a biomimetic organic interface. Use: cellular/fluid shapes, breathing animations, generative patterns, bioluminescent colors, physics-based movement, nature algorithms, life-like elements, flowing gradients.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
