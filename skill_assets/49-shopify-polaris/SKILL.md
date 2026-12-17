---
name: 49-shopify-polaris
description: "Shopify Polaris。商家后台语义色、紧凑表单、系统化组件。适用于 Shopify admin apps, merchant tools, checkout, customer accounts, POS, and extensions；不用于 Generic marketing sites or products outside Shopify surfaces。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Shopify Polaris

## 定位

| 项 | 值 |
|---|---|
| 类型 | Platform/System |
| 状态 | active |
| 起源 | Shopify Polaris, current |
| 复杂度 | Medium |
| 关键词 | shopify polaris, merchant admin, commerce, checkout, web components, app home |
| 适用 | Shopify admin apps, merchant tools, checkout, customer accounts, POS, and extensions |
| 不适用 | Generic marketing sites or products outside Shopify surfaces |
| 别名 | Polaris\|Polaris Web Components |

## 配色

主色：Shopify admin semantic tokens and merchant brand accents

辅色：System semantic tokens; product brand accents

## 设计令牌

```text
--color-primary, --color-surface, --color-on-surface, --radius-control, --motion-duration, --focus-ring
```

## 效果与动效

Purposeful admin feedback and restrained transitions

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

Design a Shopify Polaris merchant workflow using official web components, admin-native hierarchy, clear actions, semantic status feedback, and consistent commerce patterns. Keep scope tied to Shopify surfaces.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
