---
name: 38-anti-polish-raw-aesthetic
description: "反精致 / 原生粗糙（Anti-Polish / Raw Aesthetic）。纸白底、铅笔灰、故意不齐与手作痕迹。适用于 Creative portfolios, artist sites, indie brands, handmade products, authentic storytelling, editorial；不用于 Corporate enterprise, fintech, healthcare, government, polished SaaS。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Anti-Polish / Raw Aesthetic · 反精致 / 原生粗糙

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2025+ Anti-Digital |
| 复杂度 | Low |
| 关键词 | Hand-drawn, collage, scanned textures, unfinished, imperfect, authentic, human, sketch, raw marks, creative process |
| 适用 | Creative portfolios, artist sites, indie brands, handmade products, authentic storytelling, editorial |
| 不适用 | Corporate enterprise, fintech, healthcare, government, polished SaaS |
| 别名 | Anti-Polish Raw |

## 配色

主色：Paper White #FAFAF8, Pencil Grey #4A4A4A, Marker Black #1A1A1A, Kraft Brown #C4A77D

辅色：Watercolor washes, pencil shading, ink splatters, tape textures, aged paper tones

可直接取用的色值：`#FAFAF8` `#4A4A4A` `#1A1A1A` `#C4A77D`

## 设计令牌

```css
:root {
  --paper-bg: #FAFAF8;
  --pencil-color: #4A4A4A;
  --marker-black: #1A1A1A;
  --kraft-brown: #C4A77D;
  --sketch-rotation: random(-3deg, 3deg);
  --texture-opacity: 0.3;
}
```

## 效果与动效

No smooth transitions, hand-drawn animations, paper texture overlays, jitter effects, sketch reveal

## 实现清单

- Textures loaded
- Hand-drawn elements present
- Imperfections intentional
- Authentic feel achieved
- Performance ok with textures
- Accessibility maintained

## CSS 关键字

```text
background: url(paper-texture.png), filter: grayscale() contrast(), border: hand-drawn SVG, transform: rotate(small random), no smooth transitions, sketch-style fonts, opacity variations
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | css\|svg |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design with anti-polish raw aesthetic. Use: hand-drawn elements, scanned textures, unfinished look, paper/pencil textures, collage style, authentic imperfection, sketch marks, tape/sticker overlays, human touch.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
