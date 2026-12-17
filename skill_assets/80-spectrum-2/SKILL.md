---
name: 80-spectrum-2
description: "Spectrum 2。语义令牌、自适应动效与包容性对比。适用于 New Adobe-style creative and document surfaces adopting Spectrum 2；不用于 Products not aligned with Adobe professional workflows。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Spectrum 2

## 定位

| 项 | 值 |
|---|---|
| 类型 | Platform/System |
| 状态 | supplemental |
| 起源 | Adobe Spectrum 2, 2023+ |
| 复杂度 | Medium |
| 关键词 | spectrum 2, adobe, expressive, approachable, adaptive, inclusive, creative tools |
| 适用 | New Adobe-style creative and document surfaces adopting Spectrum 2 |
| 不适用 | Products not aligned with Adobe professional workflows |
| 别名 | Adobe Spectrum 2\|S2 |
| 父风格 | spectrum-design-system |

## 配色

主色：Spectrum 2 semantic themes with updated contrast and personalization

辅色：System semantic tokens; product brand accents

## 设计令牌

```text
--color-primary, --color-surface, --color-on-surface, --radius-control, --motion-duration, --focus-ring
```

## 效果与动效

Updated depth, expressive illustration, adaptive motion

## 实现清单

- Use official tokens and components; preserve platform conventions; test keyboard
- contrast
- zoom
- motion preferences
- and responsive behavior

## CSS 关键字

```text
design tokens, semantic color, component states, focus-visible, reduced motion
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ◐ Medium |
| 框架兼容 | custom\|spectrum-web-components |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a Spectrum 2 professional surface with updated typography, approachable icons, layered depth, adaptive themes, and expressive but controlled visuals. Follow official Spectrum 2 tokens and component guidance.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
