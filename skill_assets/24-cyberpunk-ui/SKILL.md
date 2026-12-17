---
name: 24-cyberpunk-ui
description: "赛博朋克（Cyberpunk UI）。等宽字、荧光绿洋红、扫描线与故障感。适用于 Gaming platforms, tech products, crypto apps, sci-fi applications, developer tools, entertainment；不用于 Corporate enterprise, healthcare, family apps, conservative brands, elderly users。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Cyberpunk UI · 赛博朋克

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Cyberpunk |
| 复杂度 | Medium |
| 关键词 | Neon, dark mode, terminal, HUD, sci-fi, glitch, dystopian, futuristic, matrix, tech noir |
| 适用 | Gaming platforms, tech products, crypto apps, sci-fi applications, developer tools, entertainment |
| 不适用 | Corporate enterprise, healthcare, family apps, conservative brands, elderly users |

## 配色

主色：#00FF00 (Matrix Green), #FF00FF (Magenta), #00FFFF (Cyan), #0D0D0D (Dark)

辅色：Neon gradients, scanline overlays, glitch colors, terminal green accents

可直接取用的色值：`#00FF00` `#FF00FF` `#00FFFF` `#0D0D0D`

## 设计令牌

```css
:root {
  --bg-dark: #0D0D0D;
  --neon-green: #00FF00;
  --neon-magenta: #FF00FF;
  --neon-cyan: #00FFFF;
  --scanline-opacity: 0.1;
  --glitch-duration: 0.3s;
}
```

## 效果与动效

Neon glow (text-shadow), glitch animations (skew/offset), scanlines (::before overlay), terminal fonts

## 实现清单

- Dark background only
- Neon accents visible
- Glitch effect subtle
- Scanlines optional
- Monospace font
- Terminal aesthetic

## CSS 关键字

```text
background: #0D0D0D, color: #00FF00 or #FF00FF, font-family: monospace, text-shadow: 0 0 10px neon, animation: glitch (transform skew), ::before scanlines (repeating-linear-gradient)
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | not-recommended |
| 深色模式 | supported |
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ◐ Medium |
| 框架兼容 | tailwind\|css |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a cyberpunk interface. Use: neon colors on dark (#0D0D0D), terminal/HUD aesthetic, glitch effects, scanlines overlay, matrix green accents, monospace fonts, angular shapes, dystopian tech feel.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
