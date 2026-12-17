---
name: 17-inclusive-design
description: "包容性设计（Inclusive Design）。多模态编码、形状与文字双通道、可读优先。适用于 Public services, education, healthcare, finance, government, accessible consumer, inclusive；不用于 None - accessibility universal。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Inclusive Design · 包容性设计

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | Universal |
| 复杂度 | Low |
| 关键词 | Accessible, color-blind friendly, high contrast, haptic feedback, voice interaction, screen reader, enhanced contrast targets, universal |
| 适用 | Public services, education, healthcare, finance, government, accessible consumer, inclusive |
| 不适用 | None - accessibility universal |

## 配色

主色：Measured contrast pairs targeting 7:1 for normal text, avoid red-green only, symbol-based indicators, high contrast primary

辅色：Supporting patterns (stripes, dots, hatch), symbols, combinations, clear non-color indicators

## 设计令牌

```css
:root {
  --contrast-ratio: 7:1;
  --font-size: 16px+;
  --keyboard-accessible: true;
  --sr-test-required: true;
  --wcag-target: enhanced;
  --color-symbols: true;
  --haptic: enabled;
}
```

## 效果与动效

Haptic feedback (vibration), voice guidance, focus indicators (4px+ ring), motion options, alt content, semantic

## 实现清单

- complete-page conformance tested against the chosen target
- 7:1+ contrast all text
- Keyboard accessible (Tab/Enter)
- Screen reader tested
- Focus visible 3-4px
- No color-only indicators
- Haptic fallback

## CSS 关键字

```text
aria-* attributes complete, role attributes semantic, focus-visible: 3-4px ring, color-contrast: 7:1+, @media (prefers-reduced-motion), alt text on all images, form labels properly associated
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
| 框架兼容 | css |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design for universal accessibility: high contrast (7:1+), large text (16px+), keyboard-only navigation, screen reader optimization, enhanced accessibility criteria with complete-page verification, symbol-based color indicators (not color-only), haptic feedback, voice interaction support, reduced motion options.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
