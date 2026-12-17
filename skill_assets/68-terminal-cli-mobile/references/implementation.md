# Terminal CLI (Mobile) · 实现规则

## 适用场景

Developer tools, Web3/blockchain apps, geek-culture apps, ARG games, sci-fi/noir gaming companions, hacker/security tools, creative studio portfolios

## 禁用场景

Consumer products, health apps, anything requiring approachability or warmth, children's apps, standard enterprise contexts

## 关键词索引

terminal, cli, matrix green, monospace, hacker, ascii, command line, developer, web3, crypto, sci-fi, OLED, retro-future, field operative

## 实现清单

- 0px border-radius everywhere
- ASCII-style borders on cards
- Boot sequence on launch
- Blinking cursor component
- Typewriter hook for new content
- Scanline overlay (0.05 opacity)
- Haptic on every button press
- Footer status bar component
- hitSlop on all bracketed buttons (44×44dp)
- Reduced motion respected

## CSS 关键字

```text
borderRadius: 0 (ALL elements), borderWidth: 1, borderColor: '#33FF00', backgroundColor: '#050505', color: '#33FF00', fontFamily: 'SpaceMono-Regular' or JetBrains Mono, fontSize: 12 or 14 or 16 only, lineHeight: 1.2x fontSize, Haptics.impactAsync(Light) on every press, useAnimatedValue blink 500ms, hitSlop: 12px all sides for bracketed buttons
```

## 提示词素材

Design a Terminal CLI (Mobile) mobile interface using terminal, cli, matrix green, monospace, hacker, ascii, command line, developer. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.
