# Accessible & Ethical · 实现规则

## 适用场景

Government, healthcare, education, inclusive products, large audience, legal compliance, public

## 禁用场景

None - accessibility universal

## 关键词索引

Accessible, inclusive interface, high contrast, large text (16px+), keyboard navigation, screen reader friendly, accessibility standards aware, focus state, semantic

## 实现清单

- complete-page conformance tested against the chosen target
- 7:1+ contrast checked
- Keyboard navigation tested
- Screen reader tested
- Focus visible 3-4px
- Semantic HTML used
- Touch targets 44x44px

## CSS 关键字

```text
color-contrast: 7:1+, font-size: 16px+, outline: 3-4px on :focus-visible, aria-label, role attributes, @media (prefers-reduced-motion), touch-target: 44x44px, cursor: pointer
```

## 提示词素材

Design toward enhanced accessibility criteria; verify complete-page conformance. Include: high contrast (7:1+), large text (16px+), keyboard navigation, screen reader compatibility, focus states visible (3-4px ring), semantic HTML, ARIA labels, skip links, reduced motion support (prefers-reduced-motion), 44x44px touch targets.
