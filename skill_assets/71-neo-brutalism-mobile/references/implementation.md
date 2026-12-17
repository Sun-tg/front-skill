# Neo Brutalism (Mobile) · 实现规则

## 适用场景

Creative tools, collab platforms, Gen Z marketing & e-commerce, portfolio sites, sticker-book style content apps

## 禁用场景

Serious enterprise apps, conservative industries, sober fintech, accessibility-first contexts (must tune contrast)

## 关键词索引

neo brutalism, pop art, stickers, thick borders, cream background, hot red, vivid yellow, soft violet, hard offset shadow, mechanical press, collage

## 实现清单

- 4px borders on major elements
- Hard offset shadow implemented via extra View
- Mechanical press hides shadow
- Cream canvas background
- Pop-art color palette used
- Cards/badges slightly rotated
- No gradients or soft shadows
- Only bold/black type weights
- Badges slapped with absolute positioning
- Anti-patterns (no subtle gray
- no blur) avoided

## CSS 关键字

```text
borderWidth: 4 (primary), 2 (secondary), borderRadius: 0 or 999 (badges only), backgroundColor: '#FFFDF5', shadow implemented as offset View, transform: [{translateX:4},{translateY:4}] on PressIn, fontFamily: 'SpaceGrotesk-Bold', fontWeight: '700/900', transform: [{ rotate: '-1deg' }] on cards, padding: 20
```

## 提示词素材

Design a Neo Brutalism (Mobile) mobile interface using neo brutalism, pop art, stickers, thick borders, cream background, hot red, vivid yellow, soft violet. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.
