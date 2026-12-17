---
name: 16-micro-interactions
description: "微交互（Micro-interactions）。小尺度反馈：按压、悬停、聚焦各有专属动效。适用于 Mobile apps, touchscreen UIs, productivity tools, user-friendly, consumer apps, interactive components；不用于 Desktop-only, critical performance, accessibility-first (alternatives needed)。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Micro-interactions · 微交互

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Small animations, gesture-based, tactile feedback, subtle animations, contextual interactions, responsive |
| 适用 | Mobile apps, touchscreen UIs, productivity tools, user-friendly, consumer apps, interactive components |
| 不适用 | Desktop-only, critical performance, accessibility-first (alternatives needed) |

## 配色

主色：Subtle color shifts (10-20%), feedback: Green #22C55E, Red #EF4444, Amber #F59E0B

辅色：Accent feedback, neutral supporting, clear action indicators

可直接取用的色值：`#22C55E` `#EF4444` `#F59E0B`

## 设计令牌

```css
:root {
  --micro-animation-duration: 50-100ms;
  --gesture-responsive: true;
  --haptic-feedback: true;
  --loading-animation: smooth;
  --state-feedback: success+error;
}
```

## 效果与动效

Small hover (50-100ms), loading spinners, success/error state anim, gesture-triggered (swipe/pinch), haptic

## 实现清单

- Micro-animations 50-100ms
- Gesture-responsive
- Tactile feedback visual/haptic
- Loading spinners smooth
- Success/error states clear
- Hover effects subtle

## CSS 关键字

```text
animation: short 50-100ms, transition: hover states, @media (hover: hover) for desktop, :active for press, haptic-feedback CSS/API, loading animation smooth loop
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
| 框架兼容 | framer-motion\|react-spring |
| 首选模式 | auto |
| RTL 支持 | partial |

## 提示词素材

Design with delightful micro-interactions: small 50-100ms animations, gesture-based responses, tactile feedback, loading spinners, success/error states, subtle hover effects, haptic feedback triggers for mobile. Focus on responsive, contextual interactions.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
