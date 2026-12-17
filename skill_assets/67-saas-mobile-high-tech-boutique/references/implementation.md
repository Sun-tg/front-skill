# SaaS Mobile (High-Tech Boutique) · 实现规则

## 适用场景

B2B SaaS mobile dashboards, fintech apps, developer tool mobile companions, marketing analytics apps, HR/operations apps, modern business productivity

## 禁用场景

Pure consumer entertainment, children's apps, highly decorative lifestyle apps, contexts where Electric Blue feels too corporate

## 关键词索引

saas, electric blue, gradient, fintech, spring animation, dual font, glassmorphism, boutique, premium, calistoga, inter, mono, tactile, haptic, bento

## 实现清单

- SafeAreaView wraps all screens
- All touch targets ≥ 44×44px
- Spring config used for all transitions
- Gradient buttons (not flat)
- Haptic on every Pressable
- Section badges with PulseDot
- Staggered entrance animation on screen mount
- JetBrains Mono for data labels
- Calistoga for hero headlines
- Elevation/shadow on cards

## CSS 关键字

```text
borderRadius: 16 (buttons/cards), LinearGradient colors={['#0052FF','#4D7CFF']}, shadowOpacity: 0.1, shadowRadius: 10, elevation: 4, Haptics.impactAsync(ImpactFeedbackStyle.Light) on press, withSpring({mass:1, damping:15, stiffness:120}), withTiming Y:20→0 opacity:0→1 staggered entrance, LayoutAnimation.configureNext for list updates, BlurView on nav bars
```

## 提示词素材

Design a SaaS Mobile (High-Tech Boutique) mobile interface using saas, electric blue, gradient, fintech, spring animation, dual font, glassmorphism, boutique. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.
