---
name: 74-cyberpunk-mobile-hud
description: "赛博朋克 HUD（移动）（Cyberpunk Mobile HUD）。霓虹绿洋红、切角与 CRT 扫描线。适用于 Gaming dashboards, crypto/cyberpunk apps, sci-fi companion tools, hacker OS skins, data-heavy monitoring HUDs；不用于 Serious enterprise, health/finance requiring calm trust, minimal editorial apps。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Cyberpunk Mobile HUD · 赛博朋克 HUD（移动）

## 定位

| 项 | 值 |
|---|---|
| 类型 | Mobile |
| 状态 | supplemental |
| 起源 | Cyber-Noir |
| 复杂度 | High |
| 关键词 | cyberpunk, neon, glitch, chamfered, orbitron, jetbrains, scanlines, crt, hud, matrix, military, decker |
| 适用 | Gaming dashboards, crypto/cyberpunk apps, sci-fi companion tools, hacker OS skins, data-heavy monitoring HUDs |
| 不适用 | Serious enterprise, health/finance requiring calm trust, minimal editorial apps |
| 父风格 | hud-sci-fi-fui |

## 配色

主色：Void #0A0A0F, Card #12121A

辅色：Neon Green #00FF88, Neon Magenta #FF00FF, Cyber Cyan #00D4FF, Neutral Text #E0E0E0, Alert Red #FF3366, Border #2A2A3A

可直接取用的色值：`#0A0A0F` `#12121A` `#00FF88` `#FF00FF` `#00D4FF` `#E0E0E0` `#FF3366` `#2A2A3A` `#1C1C2E`

## 设计令牌

```css
:root {
  --bg: #0A0A0F;
  --card: #12121A;
  --fg: #E0E0E0;
  --muted: #1C1C2E;
  --accent: #00FF88;
  --accent2: #FF00FF;
  --accent3: #00D4FF;
  --border: #2A2A3A;
  --destructive: #FF3366;
  --radius: 0px;
  --font-heading: Orbitron;
  --font-body: JetBrains Mono;
}
```

## 效果与动效

Deep void background with neon radiance, chamfered 45° corners via SVG/Skia, scanline overlay, CRT flicker opacity oscillation, glitch animations (translateX ±2), neon pulses around buttons, HUD corner brackets, terminal prompt text inputs, heavy use of blurView holographic panels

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

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | not-recommended |
| 深色模式 | supported |
| 性能 | cost:high\|drivers:animation,large-images |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | react-native\|custom\|expo |
| 首选模式 | dark |
| RTL 支持 | caveats |

## 提示词素材

Design a Cyberpunk Mobile HUD mobile interface using cyberpunk, neon, glitch, chamfered, orbitron, jetbrains, scanlines, crt. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
