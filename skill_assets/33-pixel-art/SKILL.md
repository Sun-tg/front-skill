---
name: 33-pixel-art
description: "像素艺术（Pixel Art）。硬边像素、8px 网格、NES 限色、无抗锯齿。适用于 Indie games, retro tools, creative portfolios, nostalgia marketing, Web3/NFT；不用于 Professional corporate, modern SaaS, high-res photography sites。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Pixel Art · 像素艺术

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 1980s Arcade |
| 复杂度 | Medium |
| 关键词 | Retro, 8-bit, 16-bit, gaming, blocky, nostalgic, pixelated, arcade |
| 适用 | Indie games, retro tools, creative portfolios, nostalgia marketing, Web3/NFT |
| 不适用 | Professional corporate, modern SaaS, high-res photography sites |

## 配色

主色：Primary colors (NES Palette), brights, limited palette

辅色：Black outlines, shading via dithering or block colors

可直接取用的色值：`#000000`

## 设计令牌

```css
:root {
  --pixel-size: 4px;
  --font: pixel font;
  --border-style: pixel-shadow;
  --anti-alias: none;
}
```

## 效果与动效

Frame-by-frame sprite animation, blinking cursor, instant transitions, marquee text

## 实现清单

- Pixelated fonts loaded
- Images sharp (no blur)
- CSS box-shadow for pixel borders
- Retro palette
- Blocky layout

## CSS 关键字

```text
font-family: 'Press Start 2P', image-rendering: pixelated, box-shadow: 4px 0 0 #000 (pixel border), no anti-aliasing
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ◐ Medium |
| 框架兼容 | custom\|canvas |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a pixel art inspired interface. Use: pixelated fonts, 8-bit or 16-bit aesthetic, sharp edges (image-rendering: pixelated), limited color palette, blocky UI elements, retro gaming feel.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
