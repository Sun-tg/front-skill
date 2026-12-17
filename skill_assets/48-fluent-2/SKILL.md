---
name: 48-fluent-2
description: "Fluent 2。亚克力材质、细边框层次、微软式中性色阶。适用于 Microsoft 365, Windows, Copilot, and enterprise line-of-business tools；不用于 Products that should not inherit Microsoft platform conventions。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Fluent 2

## 定位

| 项 | 值 |
|---|---|
| 类型 | Platform/System |
| 状态 | active |
| 起源 | Microsoft Fluent 2, current |
| 复杂度 | Medium |
| 关键词 | fluent 2, microsoft, enterprise, calm, rounded, tokenized, cross-platform, copilot |
| 适用 | Microsoft 365, Windows, Copilot, and enterprise line-of-business tools |
| 不适用 | Products that should not inherit Microsoft platform conventions |
| 别名 | Fluent UI\|Microsoft Fluent 2 |

## 配色

主色：Fluent neutral palette with brand and status tokens

辅色：System semantic tokens; product brand accents

## 设计令牌

```text
--color-primary, --color-surface, --color-on-surface, --radius-control, --motion-duration, --focus-ring
```

## 效果与动效

Subtle depth, calm transitions, platform-adaptive motion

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
| 框架兼容 | custom |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a Fluent 2 product surface using calm hierarchy, standardized corners, semantic tokens, subtle depth, and platform-aware components. Preserve Microsoft interaction patterns and accessible focus states.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
