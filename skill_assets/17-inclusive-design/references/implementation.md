# Inclusive Design · 实现规则

## 适用场景

Public services, education, healthcare, finance, government, accessible consumer, inclusive

## 禁用场景

None - accessibility universal

## 关键词索引

Accessible, color-blind friendly, high contrast, haptic feedback, voice interaction, screen reader, enhanced contrast targets, universal

## 实现清单

- complete-page conformance tested against the chosen target
- 7:1+ contrast all text
- Keyboard accessible (Tab/Enter)
- Screen reader tested
- Focus visible 3-4px
- No color-only indicators
- Haptic fallback

## CSS 关键字

```text
aria-* attributes complete, role attributes semantic, focus-visible: 3-4px ring, color-contrast: 7:1+, @media (prefers-reduced-motion), alt text on all images, form labels properly associated
```

## 提示词素材

Design for universal accessibility: high contrast (7:1+), large text (16px+), keyboard-only navigation, screen reader optimization, enhanced accessibility criteria with complete-page verification, symbol-based color indicators (not color-only), haptic feedback, voice interaction support, reduced motion options.
