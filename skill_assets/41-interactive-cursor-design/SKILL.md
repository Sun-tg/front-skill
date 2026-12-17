---
name: 41-interactive-cursor-design
description: "交互光标设计（Interactive Cursor Design）。指针即主体：跟随光圈、磁吸与轨迹反馈。适用于 Creative portfolios, interactive experiences, agency sites, product showcases, gaming, entertainment；不用于 Mobile-first (no cursor), accessibility-critical, data-heavy dashboards, forms。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Interactive Cursor Design · 交互光标设计

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2025+ Interactive |
| 复杂度 | Medium |
| 关键词 | Custom cursor, cursor as tool, hover effects, cursor feedback, pointer transformation, cursor trail, magnetic cursor |
| 适用 | Creative portfolios, interactive experiences, agency sites, product showcases, gaming, entertainment |
| 不适用 | Mobile-first (no cursor), accessibility-critical, data-heavy dashboards, forms |

## 配色

主色：Brand-dependent, cursor accent color, high contrast for visibility

辅色：Trail colors, hover state colors, magnetic zone indicators, feedback colors

## 设计令牌

```css
:root {
  --cursor-size: 20px;
  --cursor-hover-scale: 1.5;
  --magnetic-distance: 100px;
  --trail-length: 10;
  --trail-fade: 0.1;
  --blend-mode: difference;
}
```

## 效果与动效

Cursor scale on hover, magnetic pull to elements, cursor morphing, trail effects, blend mode cursors, click feedback

## 实现清单

- Custom cursor works
- Hover morph smooth
- Magnetic pull subtle
- Trail performance ok
- Click feedback visible
- Touch fallback provided

## CSS 关键字

```text
cursor: none (custom), position: fixed for cursor element, mix-blend-mode: difference, transform on hover targets, magnetic effect (JS position lerp), trail with opacity fade, scale on click
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | not-recommended |
| 转化导向 | ✓ High |
| 框架兼容 | gsap\|framer-motion\|custom |
| 首选模式 | auto |
| RTL 支持 | caveats |

## 提示词素材

Design with interactive cursor effects. Use: custom cursor, cursor morphing on hover, magnetic cursor pull, cursor trails, blend mode cursors, click feedback animations, cursor as interaction tool, pointer transformation.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
