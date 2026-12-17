---
name: 19-soft-ui-evolution
description: "柔和界面进化（Soft UI Evolution）。保留新拟态的柔光，同时抬高对比度。适用于 Modern enterprise apps, SaaS platforms, health/wellness, modern business tools, professional, hybrid；不用于 Extreme minimalism, critical performance, systems without modern OS。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Soft UI Evolution · 柔和界面进化

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Evolved soft UI, better contrast, modern aesthetics, subtle depth, accessibility-focused, improved shadows, hybrid |
| 适用 | Modern enterprise apps, SaaS platforms, health/wellness, modern business tools, professional, hybrid |
| 不适用 | Extreme minimalism, critical performance, systems without modern OS |

## 配色

主色：Improved contrast pastels: Soft Blue #87CEEB, Soft Pink #FFB6C1, Soft Green #90EE90, better hierarchy

辅色：Better combinations, accessible secondary, supporting with improved contrast, modern accents

可直接取用的色值：`#87CEEB` `#FFB6C1` `#90EE90`

## 设计令牌

```css
:root {
  --shadow-soft: modern blend;
  --border-radius: 10px;
  --animation-duration: 200-300ms;
  --contrast-ratio: 4.5:1+;
  --color-hierarchy: improved;
  --wcag-target: project-defined;
}
```

## 效果与动效

Improved shadows (softer than flat, clearer than neumorphism), modern (200-300ms), focus visible, measured contrast targets

## 实现清单

- Contrast measured against the chosen project target
- Soft shadows modern
- Border-radius 8-12px
- Animations 200-300ms
- Focus states visible
- Color hierarchy clear

## CSS 关键字

```text
box-shadow: softer multi-layer (0 2px 4px), background: improved contrast pastels, border-radius: 8-12px, animation: 200-300ms smooth, outline: 2-3px on focus, contrast: 4.5:1+
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|mui\|chakra |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design evolved neumorphism with improved contrast (measured contrast targets), modern aesthetics, subtle depth, accessibility focus. Use soft shadows (softer than flat but clearer than pure neumorphism), better color hierarchy, improved focus states, modern 200-300ms animations.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
