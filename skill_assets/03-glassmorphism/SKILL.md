---
name: 03-glassmorphism
description: "玻璃拟态（Glassmorphism）。半透明层叠、背景模糊、折射边框。适用于 Modern SaaS, financial dashboards, high-end corporate, lifestyle apps, modal overlays, navigation；不用于 Low-contrast backgrounds, critical accessibility, performance-limited, dark text on dark。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Glassmorphism · 玻璃拟态

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Frosted glass, transparent, blurred background, layered, vibrant background, light source, depth, multi-layer |
| 适用 | Modern SaaS, financial dashboards, high-end corporate, lifestyle apps, modal overlays, navigation |
| 不适用 | Low-contrast backgrounds, critical accessibility, performance-limited, dark text on dark |

## 配色

主色：Translucent white: rgba(255,255,255,0.1-0.3)

辅色：Vibrant: Electric Blue #0080FF, Neon Purple #8B00FF, Vivid Pink #FF1493, Teal #20B2AA

可直接取用的色值：`#0080FF` `#8B00FF` `#FF1493` `#20B2AA`

## 设计令牌

```css
:root {
  --blur-amount: 15px;
  --glass-opacity: 0.15;
  --border-color: rgba(255,255,255,0.2);
  --background: vibrant color;
  --text-color: light/dark based on BG;
}
```

## 效果与动效

Backdrop blur (10-20px), subtle border (1px solid rgba white 0.2), light reflection, Z-depth

## 实现清单

- Backdrop-filter blur 10-20px
- Translucent white 15-30% opacity
- Subtle border 1px light
- Vibrant background verified
- Text contrast 4.5:1 checked

## CSS 关键字

```text
backdrop-filter: blur(15px), background: rgba(255, 255, 255, 0.15), border: 1px solid rgba(255,255,255,0.2), -webkit-backdrop-filter: blur(15px), z-index layering for depth
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|mui\|chakra |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a glassmorphic interface with frosted glass effect. Use backdrop blur (10-20px), translucent overlays (rgba 10-30% opacity), vibrant background colors, subtle borders, light source reflection, layered depth. Perfect for modern overlays and cards.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
