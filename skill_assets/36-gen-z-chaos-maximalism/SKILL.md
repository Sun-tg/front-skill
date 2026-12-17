---
name: 36-gen-z-chaos-maximalism
description: "Z 世代混沌极繁（Gen Z Chaos / Maximalism）。撞色荧光、旋转倾斜、拒绝统一栅格。适用于 Gen Z lifestyle brands, music artists, creative portfolios, viral marketing, fashion；不用于 Corporate, government, healthcare, banking, serious tools。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Gen Z Chaos / Maximalism · Z 世代混沌极繁

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2023+ Internet Core |
| 复杂度 | High |
| 关键词 | Chaos, clutter, stickers, raw, collage, mixed media, loud, internet culture, ironic |
| 适用 | Gen Z lifestyle brands, music artists, creative portfolios, viral marketing, fashion |
| 不适用 | Corporate, government, healthcare, banking, serious tools |
| 别名 | Gen Z Chaos |

## 配色

主色：Clashing Brights: #FF00FF, #00FF00, #FFFF00, #0000FF

辅色：Gradients, rainbow, glitch, noise, heavily saturated mix

可直接取用的色值：`#FF00FF` `#00FF00` `#FFFF00` `#0000FF`

## 设计令牌

```css
:root {
  --chaos-pink: #FF00FF;
  --chaos-green: #00FF00;
  --chaos-yellow: #FFFF00;
  --chaos-blue: #0000FF;
  --jitter-amount: 5deg;
  --saturate: 150%;
}
```

## 效果与动效

Marquee scrolls, jitter, sticker layering, GIF overload, random placement, drag-and-drop

## 实现清单

- Colors clash intentionally
- Stickers/overlays present
- Layout chaotic but usable
- GIFs optimized
- Mobile scrollable
- Performance acceptable

## CSS 关键字

```text
mix-blend-mode: multiply/screen, transform: rotate(random), animation: jitter, marquee text, position: absolute for scattered elements, filter: saturate(150%), z-index chaos
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:high\|drivers:animation,large-images |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ✓ High (Viral) |
| 框架兼容 | css-in-js |
| 首选模式 | auto |
| RTL 支持 | partial |

## 提示词素材

Design a Gen Z chaos maximalist interface. Use: clashing bright colors, sticker overlays, collage aesthetic, raw/unpolished feel, mixed media, ironic elements, loud typography, GIF-heavy, internet culture references.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
