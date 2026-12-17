---
name: 15-motion-driven
description: "动效驱动（Motion-Driven）。运动承担叙事：位移、流动渐变、节奏感。适用于 Portfolio sites, storytelling platforms, interactive experiences, entertainment apps, creative, SaaS；不用于 Data dashboards, critical accessibility, low-power devices, content-heavy, motion-sensitive。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Motion-Driven · 动效驱动

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Modern |
| 复杂度 | High |
| 关键词 | Animation-heavy, microinteractions, smooth transitions, scroll effects, parallax, entrance anim, page transitions |
| 适用 | Portfolio sites, storytelling platforms, interactive experiences, entertainment apps, creative, SaaS |
| 不适用 | Data dashboards, critical accessibility, low-power devices, content-heavy, motion-sensitive |

## 配色

主色：Bold colors emphasize movement, high contrast animated, dynamic gradients, accent action colors

辅色：Transitional states, success (Green #22C55E), error (Red #EF4444), neutral feedback

可直接取用的色值：`#22C55E` `#EF4444`

## 设计令牌

```css
:root {
  --animation-duration: 300-400ms;
  --parallax-layers: 5;
  --scroll-behavior: smooth;
  --gpu-accelerated: true;
  --entrance-animation: true;
  --page-transition: smooth;
}
```

## 效果与动效

Scroll anim (Intersection Observer), hover (300-400ms), entrance, parallax (3-5 layers), page transitions

## 实现清单

- Scroll animations active
- Parallax 3-5 layers
- Entrance animations smooth
- Page transitions fluid
- GPU accelerated
- Prefers-reduced-motion respected

## CSS 关键字

```text
animation: @keyframes scroll-reveal, transform: translateY/X, Intersection Observer API, will-change: transform, scroll-behavior: smooth, animation-duration: 300-400ms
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
| 框架兼容 | gsap\|framer-motion |
| 首选模式 | auto |
| RTL 支持 | partial |

## 提示词素材

Build an animation-heavy interface with scroll-triggered animations, microinteractions, parallax scrolling (3-5 layers), smooth transitions (300-400ms), entrance animations, page transitions. Use Intersection Observer for scroll effects, transform for performance, GPU acceleration.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
