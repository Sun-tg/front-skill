---
name: 11-retro-futurism
description: "复古未来主义（Retro-Futurism）。深紫夜空、霓虹粉青、地平线网格。适用于 Gaming, entertainment, music platforms, tech brands, artistic projects, nostalgic, cyberpunk；不用于 Conservative industries, critical accessibility, professional/corporate, elderly, legal/finance。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Retro-Futurism · 复古未来主义

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 1980s Retro |
| 复杂度 | Medium |
| 关键词 | Vintage sci-fi, 80s aesthetic, neon glow, geometric patterns, CRT scanlines, pixel art, cyberpunk, synthwave |
| 适用 | Gaming, entertainment, music platforms, tech brands, artistic projects, nostalgic, cyberpunk |
| 不适用 | Conservative industries, critical accessibility, professional/corporate, elderly, legal/finance |

## 配色

主色：Neon Blue #0080FF, Hot Pink #FF006E, Cyan #00FFFF, Deep Black #1A1A2E, Purple #5D34D0

辅色：Metallic Silver #C0C0C0, Gold #FFD700, duotone, 80s Pink #FF10F0, neon accents

可直接取用的色值：`#0080FF` `#FF006E` `#00FFFF` `#1A1A2E` `#5D34D0` `#C0C0C0` `#FFD700` `#FF10F0` `#000000`

## 设计令牌

```css
:root {
  --neon-colors: #0080FF #FF006E #00FFFF;
  --background: #000000;
  --font-family: monospace;
  --effect: glitch+glow;
  --scanline-opacity: 0.3;
  --crt-effect: true;
}
```

## 效果与动效

CRT scanlines (::before overlay), neon glow (text-shadow+box-shadow), glitch effects (skew/offset keyframes)

## 实现清单

- Neon colors used
- CRT scanlines effect
- Glitch animations active
- Monospace font
- Deep black background
- Glow effects applied
- 80s patterns present

## CSS 关键字

```text
color: neon colors (#0080FF, #FF006E, #00FFFF), text-shadow: 0 0 10px neon, background: #000 or #1A1A2E, font-family: monospace, animation: glitch (skew+offset), filter: hue-rotate
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ◐ Medium |
| 框架兼容 | tailwind\|css-in-js |
| 首选模式 | dark |
| RTL 支持 | full |

## 提示词素材

Build a retro-futuristic (cyberpunk/vaporwave) interface with neon colors (blue, pink, cyan), deep black background, 80s aesthetic, CRT scanlines, glitch effects, neon glow text/borders, monospace fonts, geometric patterns. Use neon text-shadow and animated glitch effects.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
