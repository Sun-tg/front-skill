# Flat Design Mobile (Touch-First) · 实现规则

## 适用场景

Cross-platform apps (iOS+Android parity), information-dense dashboards, system UI, brand illustration, onboarding flows, marketing pages, icon design

## 禁用场景

Ultra-premium contexts needing depth/shadow, dark-mode-first products, contexts where flat design reads as unfinished or sterile

## 关键词索引

flat, 2D, no shadow, color blocking, geometric, bold, poster, icon, touch-first, minimal, clean, tailored, cross-platform

## 实现清单

- Zero elevation AND shadowOpacity on all elements
- Color-blocking sections (not borders)
- All touch targets ≥ 48×48
- No gradients on flat elements
- Icons inside solid colored containers
- Pressable scale feedback
- Geometric shapes as bg decoration
- Bold flat bottom tabs (no floating)
- Primary headlines much larger than body
- 4pt spacing system throughout

## CSS 关键字

```text
shadowOpacity: 0, elevation: 0, borderRadius: 6/12/999, height: 48 minimum touch targets, spacing: 4/8/16/24/32/48 system, backgroundColor (section blocking), Pressable scale: pressed ? 0.97 : 1, fontWeight: '800' heads / '600' sub / '400' body, letterSpacing: -0.5 heads / 1 labels, textTransform: 'uppercase' labels, strokeWidth={2.5} icons, borderWidth: 3/4 for featured CTAs
```

## 提示词素材

Design a Flat Design Mobile (Touch-First) mobile interface using flat, 2D, no shadow, color blocking, geometric, bold, poster, icon. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.
