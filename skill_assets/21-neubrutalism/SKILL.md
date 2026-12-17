---
name: 21-neubrutalism
description: "新粗野主义（Neubrutalism）。黑边硬阴影、亮黄底、圆角与粗描边并存。适用于 Gen Z brands, startups, creative agencies, Figma-style apps, Notion-style interfaces, tech blogs；不用于 Luxury brands, finance, healthcare, conservative industries (too playful)。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Neubrutalism · 新粗野主义

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Modern |
| 复杂度 | Low |
| 关键词 | Bold borders, black outlines, primary colors, thick shadows, no gradients, flat colors, 45° shadows, playful, Gen Z |
| 适用 | Gen Z brands, startups, creative agencies, Figma-style apps, Notion-style interfaces, tech blogs |
| 不适用 | Luxury brands, finance, healthcare, conservative industries (too playful) |

## 配色

主色：#FFEB3B (Yellow), #FF5252 (Red), #2196F3 (Blue), #000000 (Black borders)

辅色：Limited accent colors, high contrast combinations, no gradients allowed

可直接取用的色值：`#FFEB3B` `#FF5252` `#2196F3` `#000000` `#FFDB58` `#FF6B6B` `#4ECDC4`

## 设计令牌

```css
:root {
  --border-width: 3px;
  --shadow-offset: 4px;
  --shadow-color: #000;
  --colors: high saturation;
  --font: bold sans;
}
```

## 效果与动效

box-shadow: 4px 4px 0 #000, border: 3px solid #000, no gradients, sharp corners (0px), bold typography

## 实现清单

- Hard borders (2-4px)
- Hard offset shadows
- High saturation colors
- Bold typography
- No blurs/gradients
- Distinctive 'ugly-cute' look

## CSS 关键字

```text
border: 3px solid black, box-shadow: 5px 5px 0px black, colors: #FFDB58 #FF6B6B #4ECDC4, font-weight: 700, no gradients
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
| 框架兼容 | tailwind\|bootstrap |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a neubrutalist interface. Use: high contrast, hard black borders (3px+), bright pop colors, no blur, sharp or slightly rounded corners, bold typography, hard shadows (offset 4px 4px), raw aesthetic but functional.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
