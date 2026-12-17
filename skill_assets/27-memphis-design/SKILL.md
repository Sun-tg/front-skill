---
name: 27-memphis-design
description: "孟菲斯设计（Memphis Design）。几何图形漂浮、黑描边、粉黄青撞色。适用于 Creative agencies, music sites, youth brands, event promotion, artistic portfolios, entertainment；不用于 Corporate finance, healthcare, legal, elderly users, conservative brands。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Memphis Design · 孟菲斯设计

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 1980s Postmodern |
| 复杂度 | Medium |
| 关键词 | 80s, geometric, playful, postmodern, shapes, patterns, squiggles, triangles, neon, abstract, bold |
| 适用 | Creative agencies, music sites, youth brands, event promotion, artistic portfolios, entertainment |
| 不适用 | Corporate finance, healthcare, legal, elderly users, conservative brands |

## 配色

主色：#FF71CE (Hot Pink), #FFCE5C (Yellow), #86CCCA (Teal), #6A7BB4 (Blue Purple)

辅色：Complementary geometric colors, pattern fills, contrasting accent shapes

可直接取用的色值：`#FF71CE` `#FFCE5C` `#86CCCA` `#6A7BB4`

## 设计令牌

```css
:root {
  --memphis-pink: #FF71CE;
  --memphis-yellow: #FFCE5C;
  --memphis-teal: #86CCCA;
  --memphis-purple: #6A7BB4;
  --pattern-size: 20px;
  --shape-rotation: 15deg;
}
```

## 效果与动效

transform: rotate(), clip-path: polygon(), mix-blend-mode, repeating patterns, bold shapes

## 实现清单

- Geometric shapes visible
- Colors bold/clashing
- Patterns present
- Layout asymmetric
- Playful decorations
- 80s vibe achieved

## CSS 关键字

```text
clip-path: polygon() for shapes, background: repeating patterns, transform: rotate() for tilted elements, mix-blend-mode for overlays, border: dashed/dotted patterns, bold sans-serif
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
| 框架兼容 | tailwind\|css |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a Memphis style interface. Use: bold geometric shapes (triangles, squiggles, circles), bright clashing colors, 80s postmodern aesthetic, playful patterns, dotted textures, asymmetric layouts, decorative elements.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
