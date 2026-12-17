---
name: 64-chromatic-aberration-rgb-split
description: "色差与 RGB 分离（Chromatic Aberration / RGB Split）。三通道偏移、扫描线与失真闪烁。适用于 Music platforms, gaming, tech brands, creative portfolios, nightlife, entertainment, video platforms；不用于 Corporate, healthcare, finance, accessibility-critical, elderly users。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Chromatic Aberration / RGB Split · 色差与 RGB 分离

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | supplemental |
| 起源 | 2020s Retro-Tech |
| 复杂度 | Medium |
| 关键词 | RGB split, color fringing, glitch, retro tech, VHS, analog error, distortion, lens effect |
| 适用 | Music platforms, gaming, tech brands, creative portfolios, nightlife, entertainment, video platforms |
| 不适用 | Corporate, healthcare, finance, accessibility-critical, elderly users |
| 父风格 | retro-futurism |

## 配色

主色：Offset RGB: Red #FF0000, Green #00FF00, Blue #0000FF, Black #000000

辅色：Neon accents, scan lines, noise overlays, error colors

可直接取用的色值：`#FF0000` `#00FF00` `#0000FF` `#000000`

## 设计令牌

```css
:root {
  --rgb-offset: 2px;
  --red-channel: #FF0000;
  --green-channel: #00FF00;
  --blue-channel: #0000FF;
  --glitch-duration: 0.3s;
  --scanline-opacity: 0.1;
}
```

## 效果与动效

RGB offset animation, glitch timing, scan line movement, noise flicker, distortion on hover

## 实现清单

- RGB split visible
- Glitch effect controlled
- Scan lines subtle
- Performance ok
- Readability maintained
- Reduced motion option

## CSS 关键字

```text
filter: drop-shadow with offset colors, text-shadow: RGB offset (-2px 0 red, 2px 0 cyan), animation: glitch (random offset), ::before for scanlines, mix-blend-mode: screen for overlays
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ✓ High |
| 框架兼容 | custom\|gsap |
| 首选模式 | dark |
| RTL 支持 | full |

## 提示词素材

Design with chromatic aberration RGB split effect. Use: color channel offset (R/G/B), glitch aesthetic, retro tech feel, VHS error look, lens distortion, scan lines, noise overlay, analog imperfection.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
