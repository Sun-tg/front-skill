# Motion-Driven · 实现规则

## 适用场景

Portfolio sites, storytelling platforms, interactive experiences, entertainment apps, creative, SaaS

## 禁用场景

Data dashboards, critical accessibility, low-power devices, content-heavy, motion-sensitive

## 关键词索引

Animation-heavy, microinteractions, smooth transitions, scroll effects, parallax, entrance anim, page transitions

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

## 提示词素材

Build an animation-heavy interface with scroll-triggered animations, microinteractions, parallax scrolling (3-5 layers), smooth transitions (300-400ms), entrance animations, page transitions. Use Intersection Observer for scroll effects, transform for performance, GPU acceleration.
