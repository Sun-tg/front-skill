# Bauhaus (包豪斯) · 实现规则

## 适用场景

Mobile-first apps needing high personality, onboarding flows, branding-forward product screens, artisan/design brands, editorial mobile experiences

## 禁用场景

Enterprise dashboards, accessibility-critical contexts (requires extra a11y work), data-heavy screens, conservative industries

## 关键词索引

bauhaus, geometric, constructivist, primary colors, hard shadow, bold, tactile, functional, poster, mechanical, architectural

## 实现清单

- Geometric shapes only (circle/square)
- Primary color blocking applied
- Hard offset shadows 4px
- border-2 border-black on all elements
- Mechanical press active state
- Outfit Black 900 uppercase headlines
- Safe area (pt-safe pb-safe) respected
- Thumb-friendly h-12/h-14 touch targets
- No hover states (mobile-only)
- Vertical rhythm single-column stack

## CSS 关键字

```text
border-radius: 0px (cards/inputs) or 9999px (buttons/FAB), box-shadow: 4px 4px 0px 0px #121212, active:translate-x-[2px] active:translate-y-[2px] active:shadow-none, border: 2px solid #121212, font-family: Outfit, font-weight: 900 uppercase tracking-tighter (headlines)
```

## 提示词素材

Design a Bauhaus (包豪斯) mobile interface using bauhaus, geometric, constructivist, primary colors, hard shadow, bold, tactile, functional. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.
