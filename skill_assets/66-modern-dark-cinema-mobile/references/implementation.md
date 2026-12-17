# Modern Dark (Cinema Mobile) · 实现规则

## 适用场景

Developer tools, pro productivity apps, fintech/trading dashboards, media/streaming platforms, AI tool interfaces, high-end gaming companion apps

## 禁用场景

Consumer apps needing warmth, children's apps, health/medical contexts where dark feels harsh, high-accessibility contexts needing maximum contrast

## 关键词索引

dark mode, cinematic, ambient light, glassmorphism, deep black, indigo, glow, blur, atmospheric, reanimated, haptic, premium, layered, frosted glass, linear gradient

## 实现清单

- No pure #000000 backgrounds
- LinearGradient base screen
- Animated ambient blobs (Reanimated
- native driver)
- BlurView on tab bar and headers
- borderRadius 16 on all cards
- Haptic feedback on every Pressable
- Bezier(0.16
- 1
- 0.3
- 1) easing used
- Accent glow behind primary button
- No solid grey borders (rgba only)
- Bottom sheets replace all modals

## CSS 关键字

```text
borderRadius: 16 (cards/buttons), background: LinearGradient #0a0a0f→#020203, border: StyleSheet.hairlineWidth rgba(255,255,255,0.08), BlurView intensity={20} tint='dark', useAnimatedStyle + withRepeat (blob oscillation), Easing.bezier(0.16,1,0.3,1), withSpring damping:20 stiffness:90, Haptics.impactAsync(ImpactFeedbackStyle.Light), scale: 0.97 press
```

## 提示词素材

Design a Modern Dark (Cinema Mobile) mobile interface using dark mode, cinematic, ambient light, glassmorphism, deep black, indigo, glow, blur. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.
