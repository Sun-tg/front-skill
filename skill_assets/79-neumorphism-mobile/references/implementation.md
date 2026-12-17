# Neumorphism (Mobile) · 实现规则

## 适用场景

Minimal hardware controls, smart home apps, aesthetic utility tools, health monitors, brand showcase pages

## 禁用场景

High-density data, bright multi-color apps, apps needing strong visual hierarchy via color, dark-mode-only products

## 关键词索引

neumorphism, soft ui, dual shadow, extruded, inset, clay surface, monochromatic, cool grey, haptic, ceramic, physical, depth

## 实现清单

- Single #E0E5EC base applied across all screens
- Dual shadow (light+dark) implemented via nested View
- Extruded resting state on cards/buttons
- Inset concave state on inputs
- Scale 0.97 press + shadow opacity interpolation
- Haptics Light on all presses
- No black shadows or white backgrounds
- Nested depth pattern (extruded→inset)
- Accent #6C63FF on active/focus only
- 8pt grid spacing

## CSS 关键字

```text
backgroundColor: '#E0E5EC', textPrimary: '#3D4852', textMuted: '#6B7280', accent: '#6C63FF', shadowLight: 'rgba(255,255,255,0.6)', shadowDark: 'rgba(163,177,198,0.7)', insetBg: '#D1D9E6', radiusCard: 32, radiusButton: 16, radiusPill: 999, shadowOffset: 6, shadowRadius: 10
```

## 提示词素材

Design a Neumorphism (Mobile) mobile interface using neumorphism, soft ui, dual shadow, extruded, inset, clay surface, monochromatic, cool grey. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.
