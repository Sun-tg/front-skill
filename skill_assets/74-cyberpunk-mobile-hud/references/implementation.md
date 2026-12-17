# Cyberpunk Mobile HUD · 实现规则

## 适用场景

Gaming dashboards, crypto/cyberpunk apps, sci-fi companion tools, hacker OS skins, data-heavy monitoring HUDs

## 禁用场景

Serious enterprise, health/finance requiring calm trust, minimal editorial apps

## 关键词索引

cyberpunk, neon, glitch, chamfered, orbitron, jetbrains, scanlines, crt, hud, matrix, military, decker

## 实现清单

- Chamfered corners used instead of radius
- Scanline & CRT flicker implemented
- Orbitron + JetBrains Mono typography
- Neon glow shadows on primary buttons
- Glitch animation on active states
- Prompt-style inputs with custom cursor
- HUD corner brackets implemented
- Safe-area system status bar styled
- Reduced motion disables glitch/flicker
- Icons configured with Lucide accent color

## CSS 关键字

```text
backgroundColor: '#0A0A0F', cardBg: '#12121A', accent: '#00FF88', accent2: '#FF00FF', accent3: '#00D4FF', borderColor: '#2A2A3A', destructive: '#FF3366', borderRadius: 0, chamfer via SVG path, shadowColor accent with animated radius, scanline overlay View pointerEvents='none', withRepeat glitch translateX [-2,2,0], Easing.steps(2)
```

## 提示词素材

Design a Cyberpunk Mobile HUD mobile interface using cyberpunk, neon, glitch, chamfered, orbitron, jetbrains, scanlines, crt. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.
