---
name: 28-dimensional-layering
description: "维度分层（Dimensional Layering）。多层卡片叠放、深度阴影、中性底承托。适用于 Dashboards, card layouts, modals, navigation, product showcases, SaaS interfaces；不用于 Print-style layouts, simple blogs, low-end devices, flat design requirements。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Dimensional Layering · 维度分层

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Depth, overlapping, z-index, layers, 3D, shadows, elevation, floating, cards, spatial hierarchy |
| 适用 | Dashboards, card layouts, modals, navigation, product showcases, SaaS interfaces |
| 不适用 | Print-style layouts, simple blogs, low-end devices, flat design requirements |

## 配色

主色：Neutral base (#FFFFFF, #F5F5F5, #E0E0E0) + brand accent for elevated elements

辅色：Shadow variations (sm/md/lg/xl), elevation colors, highlight colors for top layers

可直接取用的色值：`#FFFFFF` `#F5F5F5` `#E0E0E0`

## 设计令牌

```css
:root {
  --elevation-1: 0 1px 3px rgba(0,0,0,0.1);
  --elevation-2: 0 4px 6px rgba(0,0,0,0.1);
  --elevation-3: 0 10px 20px rgba(0,0,0,0.1);
  --elevation-4: 0 20px 40px rgba(0,0,0,0.15);
  --blur-amount: 8px;
}
```

## 效果与动效

z-index stacking, box-shadow elevation (4 levels), transform: translateZ(), backdrop-filter, parallax

## 实现清单

- Layers clearly defined
- Shadows show depth
- Overlaps intentional
- Hierarchy clear
- Performance optimized
- Mobile depth maintained

## CSS 关键字

```text
z-index: 1-4 levels, box-shadow: elevation scale (sm/md/lg/xl), transform: translateZ(), backdrop-filter: blur(), position: relative for stacking, parallax on scroll
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|mui\|chakra |
| 首选模式 | auto |
| RTL 支持 | partial |

## 提示词素材

Design with dimensional layering. Use: z-index depth (multiple layers), overlapping cards, elevation shadows (4 levels), floating elements, parallax depth, backdrop blur for hierarchy, spatial UI feel.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
