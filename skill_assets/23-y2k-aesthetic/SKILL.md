---
name: 23-y2k-aesthetic
description: "千禧年美学（Y2K Aesthetic）。银灰镀铬、荧光粉青、斜体与高光扫过。适用于 Fashion brands, music platforms, Gen Z brands, nostalgia marketing, entertainment, youth-focused；不用于 B2B enterprise, healthcare, finance, conservative industries, elderly users。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Y2K Aesthetic · 千禧年美学

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | Y2K 2000s |
| 复杂度 | Medium |
| 关键词 | Neon pink, chrome, metallic, bubblegum, iridescent, glossy, retro-futurism, 2000s, futuristic nostalgia |
| 适用 | Fashion brands, music platforms, Gen Z brands, nostalgia marketing, entertainment, youth-focused |
| 不适用 | B2B enterprise, healthcare, finance, conservative industries, elderly users |

## 配色

主色：#FF69B4 (Hot Pink), #00FFFF (Cyan), #C0C0C0 (Silver), #9400D3 (Purple)

辅色：Metallic gradients, glossy overlays, iridescent effects, chrome textures

可直接取用的色值：`#FF69B4` `#00FFFF` `#C0C0C0` `#9400D3`

## 设计令牌

```css
:root {
  --neon-pink: #FF69B4;
  --neon-cyan: #00FFFF;
  --chrome-silver: #C0C0C0;
  --glossy-gradient: linear-gradient(180deg, white 0%, transparent 50%);
  --glow-blur: 10px;
}
```

## 效果与动效

linear-gradient metallic, glossy buttons, 3D chrome effects, glow animations, bubble shapes

## 实现清单

- Neon colors balanced
- Chrome effects visible
- Glossy buttons styled
- Bubble shapes decorative
- Sparkle animations
- Retro fonts loaded

## CSS 关键字

```text
background: linear-gradient(135deg, #FF69B4, #00FFFF), filter: drop-shadow for glow, border-radius: 50% for bubbles, metallic gradients (silver/chrome), text-shadow: neon glow, ::before for sparkles
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|css-in-js |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a Y2K aesthetic interface. Use: neon pink/cyan colors, chrome/metallic textures, bubblegum gradients, glossy buttons, iridescent effects, 2000s futurism, star/sparkle decorations, bubble shapes, tech-optimistic vibe.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
