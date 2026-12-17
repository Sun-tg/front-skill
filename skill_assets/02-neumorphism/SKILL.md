---
name: 02-neumorphism
description: "新拟态（Neumorphism）。同色系基底、双向柔光投影、凸起与内凹。适用于 Health/wellness apps, meditation platforms, fitness trackers, minimal interaction UIs；不用于 Complex apps, critical accessibility, data-heavy dashboards, high-contrast required。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Neumorphism · 新拟态

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Soft UI, embossed, debossed, convex, concave, light source, subtle depth, rounded (12-16px), monochromatic |
| 适用 | Health/wellness apps, meditation platforms, fitness trackers, minimal interaction UIs |
| 不适用 | Complex apps, critical accessibility, data-heavy dashboards, high-contrast required |

## 配色

主色：Light pastels: Soft Blue #C8E0F4, Soft Pink #F5E0E8, Soft Grey #E8E8E8

辅色：Tints/shades (±30%), gradient subtlety, color harmony

可直接取用的色值：`#C8E0F4` `#F5E0E8` `#E8E8E8` `#F5F5F5`

## 设计令牌

```css
:root {
  --border-radius: 14px;
  --shadow-soft-1: -5px -5px 15px;
  --shadow-soft-2: 5px 5px 15px;
  --color-light: #F5F5F5;
  --color-primary: single pastel;
}
```

## 效果与动效

Soft box-shadow (multiple: -5px -5px 15px, 5px 5px 15px), smooth press (150ms), inner subtle shadow

## 实现清单

- Rounded corners 12-16px consistent
- Multiple shadow layers (2-3)
- Pastel color verified
- Monochromatic palette checked
- Press animation smooth 150ms

## CSS 关键字

```text
border-radius: 12-16px, box-shadow: -5px -5px 15px rgba(0,0,0,0.1), 5px 5px 15px rgba(255,255,255,0.8), background: linear-gradient(145deg, color1, color2), transform: scale on press
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ◐ Medium |
| 框架兼容 | tailwind\|css-in-js |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Create a neumorphic UI with soft 3D effects. Use light pastels, rounded corners (12-16px), subtle soft shadows (multiple layers), no hard lines, monochromatic color scheme with light/dark variations. Embossed/debossed effect on interactive elements.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
