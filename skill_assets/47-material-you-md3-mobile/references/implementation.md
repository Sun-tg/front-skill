# Material 3 Expressive (Mobile) · 实现规则

## 适用场景

Android, Wear OS, and Pixel-aligned products using Material 3 components

## 禁用场景

Ultra-minimal brutalist brands, terminal/hacker aesthetics, monochrome editorial apps

## 关键词索引

material 3 expressive, vibrant color, spring motion, adaptive components, flexible typography, contrasting shapes, android

## 实现清单

- MD3 color tokens applied (background/surface/container)
- All CTAs are pill-shaped
- State-layer overlays instead of opacity 0.5 hacks
- Emphasized easing used for all animations
- Floating label inputs implemented
- FAB uses tertiary color with correct elevation
- Safe areas respected for organic shapes
- No pure white background
- No harsh box-shadows (ambient only)

## CSS 关键字

```text
borderRadius: 999 (buttons/chips), containerRadius: 16–28, backgroundColor: '#FFFBFE', colorPrimary: '#6750A4', colorSecondaryContainer: '#E8DEF8', colorSurfaceContainer: '#F3EDF7', outlineColor: '#79747E', Pressable state-layer overlay (opacity 0.1–0.15), Easing.bezier(0.2,0,0,1), HapticFeedback.impactMedium on FAB, floating label using Reanimated translateY/scale
```

## 提示词素材

Design a Material 3 Expressive mobile interface with vibrant semantic color, contrasting shapes, flexible typography, adaptive components, spring motion, and reduced-motion alternatives.
