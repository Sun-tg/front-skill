---
name: 68-terminal-cli-mobile
description: "终端命令行（移动）（Terminal CLI (Mobile)）。矩阵绿等宽字、光标闪烁与扫描线。适用于 Developer tools, Web3/blockchain apps, geek-culture apps, ARG games, sci-fi/noir gaming companions, hacker/security tools, creative studio portfolios；不用于 Consumer products, health apps, anything requiring approachability or warmth, children's apps, standard enterprise contexts。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Terminal CLI (Mobile) · 终端命令行（移动）

## 定位

| 项 | 值 |
|---|---|
| 类型 | Mobile |
| 状态 | supplemental |
| 起源 | Retro-Future 1980s–2020s |
| 复杂度 | Medium |
| 关键词 | terminal, cli, matrix green, monospace, hacker, ascii, command line, developer, web3, crypto, sci-fi, OLED, retro-future, field operative |
| 适用 | Developer tools, Web3/blockchain apps, geek-culture apps, ARG games, sci-fi/noir gaming companions, hacker/security tools, creative studio portfolios |
| 不适用 | Consumer products, health apps, anything requiring approachability or warmth, children's apps, standard enterprise contexts |
| 父风格 | hud-sci-fi-fui |

## 配色

主色：Matrix Green #33FF00, OLED Black #050505

辅色：Amber #FFB000, Muted Green #1A3D1A, Error Red #FF3333, Border Green #33FF00

可直接取用的色值：`#33FF00` `#050505` `#FFB000` `#1A3D1A` `#FF3333`

## 设计令牌

```css
:root {
  --bg: #050505;
  --fg-primary: #33FF00;
  --fg-amber: #FFB000;
  --fg-muted: #1A3D1A;
  --fg-error: #FF3333;
  --border: #33FF00;
  --radius: 0px;
  --font: SpaceMono-Regular or JetBrains Mono;
  --font-sizes: 12 14 16 only;
  --blink-duration: 500ms;
  --scanline-opacity: 0.05;
}
```

## 效果与动效

Blinking cursor (500ms opacity loop), typewriter text reveal hook, scanline overlay (repeating lines 0.05 opacity), ASCII art headers, instant color inversion on press (bg-green text-black), haptic on every keystroke, boot sequence splash on launch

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

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | not-recommended |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✗ Low |
| 框架兼容 | react-native\|expo\|nativewind |
| 首选模式 | dark |
| RTL 支持 | caveats |

## 提示词素材

Design a Terminal CLI (Mobile) mobile interface using terminal, cli, matrix green, monospace, hacker, ascii, command line, developer. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
