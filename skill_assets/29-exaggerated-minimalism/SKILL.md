---
name: 29-exaggerated-minimalism
description: "夸张极简（Exaggerated Minimalism）。超大字号、极端留白、只留一个高亮色。适用于 Fashion, architecture, portfolios, agency landing pages, luxury brands, editorial；不用于 E-commerce catalogs, dashboards, forms, data-heavy, elderly users, complex apps。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Exaggerated Minimalism · 夸张极简

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Modern |
| 复杂度 | Low |
| 关键词 | Bold minimalism, oversized typography, high contrast, negative space, loud minimal, statement design |
| 适用 | Fashion, architecture, portfolios, agency landing pages, luxury brands, editorial |
| 不适用 | E-commerce catalogs, dashboards, forms, data-heavy, elderly users, complex apps |

## 配色

主色：#000000 (Black), #FFFFFF (White), single vibrant accent only

辅色：Minimal - single accent color, no secondary colors, extreme restraint

可直接取用的色值：`#000000` `#FFFFFF`

## 设计令牌

```css
:root {
  --type-giant: clamp(3rem, 10vw, 12rem);
  --type-weight: 900;
  --spacing-huge: 8rem;
  --color-primary: #000000;
  --color-bg: #FFFFFF;
  --accent: single color only;
}
```

## 效果与动效

font-size: clamp(3rem 10vw 12rem), font-weight: 900, letter-spacing: -0.05em, massive whitespace

## 实现清单

- Typography oversized
- White space extreme
- Black/white dominant
- Single accent only
- Elements minimal
- Statement clear

## CSS 关键字

```text
font-size: clamp(3rem, 10vw, 12rem), font-weight: 900, letter-spacing: -0.05em, color: #000 or #FFF, padding: 8rem+, single accent, no decorations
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
| 框架兼容 | tailwind\|custom |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design with exaggerated minimalism. Use: oversized typography (clamp 3rem-12rem), extreme negative space, black/white primary, single accent color only, bold statements, minimal elements, dramatic contrast.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
