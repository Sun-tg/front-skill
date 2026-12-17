---
name: 09-claymorphism
description: "黏土拟态（Claymorphism）。糖果粉彩、超大圆角、内高光体积感。适用于 Educational apps, children's apps, SaaS platforms, creative tools, fun-focused, onboarding, casual games；不用于 Formal corporate, professional services, data-critical, serious/medical, legal apps, finance。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Claymorphism · 黏土拟态

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Soft 3D, chunky, playful, toy-like, bubbly, thick borders (3-4px), double shadows, rounded (16-24px) |
| 适用 | Educational apps, children's apps, SaaS platforms, creative tools, fun-focused, onboarding, casual games |
| 不适用 | Formal corporate, professional services, data-critical, serious/medical, legal apps, finance |
| 别名 | Claymorphism (for patients) |

## 配色

主色：Pastel: Soft Peach #FDBCB4, Baby Blue #ADD8E6, Mint #98FF98, Lilac #E6E6FA, light BG

辅色：Soft gradients (pastel-to-pastel), light/dark variations (20-30%), gradient subtle

可直接取用的色值：`#FDBCB4` `#ADD8E6` `#98FF98` `#E6E6FA`

## 设计令牌

```css
:root {
  --border-radius: 20px;
  --border-width: 3-4px;
  --shadow-inner: inset -2px -2px 8px;
  --shadow-outer: 4px 4px 8px;
  --color-palette: pastels;
  --animation: bounce;
}
```

## 效果与动效

Inner+outer shadows (subtle, no hard lines), soft press (200ms ease-out), fluffy elements, smooth transitions

## 实现清单

- Border-radius 16-24px
- Thick borders 3-4px
- Double shadows (inner+outer)
- Pastel colors used
- Soft bounce animations
- Playful interactions

## CSS 关键字

```text
border-radius: 16-24px, border: 3-4px solid, box-shadow: inset -2px -2px 8px, 4px 4px 8px, background: pastel-gradient, animation: soft bounce (cubic-bezier 0.34, 1.56)
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|css-in-js |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a playful, toy-like interface with soft 3D, chunky elements, bubbly aesthetic, rounded edges (16-24px), thick borders (3-4px), double shadows (inner + outer), pastel colors, smooth animations. Perfect for children's apps and creative tools.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
