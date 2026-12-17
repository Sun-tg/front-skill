---
name: 61-vaporwave
description: "蒸汽波（Vaporwave）。霓虹粉青渐变、故障辉光与复古网格。适用于 Music platforms, gaming, creative portfolios, tech startups, entertainment, artistic projects；不用于 Business apps, e-commerce, education, healthcare, enterprise software。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Vaporwave · 蒸汽波

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | supplemental |
| 起源 | 1980s-90s Retro |
| 复杂度 | Medium |
| 关键词 | Synthwave, retro-futuristic, 80s-90s, neon, glitch, nostalgic, sunset gradient, dreamy, aesthetic |
| 适用 | Music platforms, gaming, creative portfolios, tech startups, entertainment, artistic projects |
| 不适用 | Business apps, e-commerce, education, healthcare, enterprise software |
| 父风格 | retro-futurism |

## 配色

主色：#FF71CE (Pink), #01CDFE (Cyan), #05FFA1 (Mint), #B967FF (Purple)

辅色：Sunset gradients, glitch overlays, VHS effects, neon accents, pastel variations

可直接取用的色值：`#FF71CE` `#01CDFE` `#05FFA1` `#B967FF`

## 设计令牌

```css
:root {
  --vapor-pink: #FF71CE;
  --vapor-cyan: #01CDFE;
  --vapor-mint: #05FFA1;
  --vapor-purple: #B967FF;
  --grid-color: rgba(255,255,255,0.1);
  --glow-intensity: 15px;
}
```

## 效果与动效

text-shadow glow, linear-gradient, filter: hue-rotate(), glitch animations, retro scan lines

## 实现清单

- Sunset gradient present
- Neon glow applied
- Retro grid visible
- Glitch effects subtle
- Dreamy atmosphere
- 80s-90s aesthetic

## CSS 关键字

```text
background: linear-gradient(180deg, #FF71CE, #01CDFE, #B967FF), filter: hue-rotate(), text-shadow: neon glow, retro grid (perspective + linear-gradient), VHS scanlines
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

Design a vaporwave aesthetic interface. Use: sunset gradients (pink/cyan/purple), 80s-90s nostalgia, glitch effects, Greek statue imagery, palm trees, grid patterns, neon glow, retro-futuristic feel, dreamy atmosphere.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
