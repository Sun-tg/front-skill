# Minimalist Monochrome · 实现规则

## 适用场景

Luxury fashion e-commerce mobile, editorial publications, high-end portfolio apps, experimental/avant-garde brands, digital exhibitions

## 禁用场景

Entertainment, colorful brands, friendly consumer apps, anything requiring visual warmth or gradient

## 关键词索引

monochrome, black white, editorial, austere, typographic, sharp, zero radius, high contrast, brutalist, pocket editorial, serif, mechanical

## 实现清单

- 0px border-radius on ALL elements
- No shadows anywhere
- Instant inversion on every tap (transition-none)
- 4px black line separates hero from content
- Safe area respected (pt-safe pb-safe)
- h-14 touch targets
- Sticky section headers with border-b
- Typography hero: word spans full screen width
- Paper noise texture on backgrounds
- Menu word-label instead of icon

## CSS 关键字

```text
border-radius: 0px (ALL elements including modals), box-shadow: none, active:bg-black active:text-white transition-none, border-b-4 border-black (section dividers), divide-y divide-black (lists), font-family: Playfair Display (headers) + Source Serif 4 (body) + JetBrains Mono (labels), background-image: noise SVG opacity-[0.03]
```

## 提示词素材

Design a Minimalist Monochrome mobile interface using monochrome, black white, editorial, austere, typographic, sharp, zero radius, high contrast. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.
