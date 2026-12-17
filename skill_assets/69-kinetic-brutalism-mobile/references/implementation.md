# Kinetic Brutalism (Mobile) · 实现规则

## 适用场景

Immersive storytelling apps, brand flagship mobile, music/culture platforms, sports apps, underground zines, limited-edition product drops, performance dashboards

## 禁用场景

Calm informational apps, healthcare, finance contexts needing trust, children's, any context where aggressive typography feels inappropriate

## 关键词索引

kinetic, brutalism, motion, marquee, acid yellow, uppercase, oversized, aggressive typography, street, zine, high contrast, scroll-driven, haptic, reanimated

## 实现清单

- Infinite marquee rows (Reanimated
- no fade edges)
- Hero parallax scroll (scale+opacity Interpolate)
- All display text uppercase
- 0px border-radius
- 2px borders
- Acid yellow card flood on press
- Haptic Medium on every interaction
- Font scale helper (windowWidth/375*size)
- Safe area for massive headers
- Reduced motion stops marquees

## CSS 关键字

```text
borderRadius: 0, borderWidth: 2, borderColor: '#3F3F46', backgroundColor: '#09090B', color: '#FAFAFA', fontWeight: '800 or 900', letterSpacing: -1 (large) or 2 (labels), lineHeight: 0.9–1.1 * fontSize, Reanimated withRepeat marquee timing 5000ms Easing.linear, Interpolate scroll→scale + opacity, Haptics.impactAsync(Medium), scale press: 0.95, 100ms color transitions
```

## 提示词素材

Design a Kinetic Brutalism (Mobile) mobile interface using kinetic, brutalism, motion, marquee, acid yellow, uppercase, oversized, aggressive typography. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.
