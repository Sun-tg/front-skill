---
name: 08-accessible-and-ethical
description: "无障碍与伦理设计（Accessible & Ethical）。7:1 对比、显式焦点环、不用色彩单通道传意。适用于 Government, healthcare, education, inclusive products, large audience, legal compliance, public；不用于 None - accessibility universal。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Accessible & Ethical · 无障碍与伦理设计

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | Universal |
| 复杂度 | Low |
| 关键词 | Accessible, inclusive interface, high contrast, large text (16px+), keyboard navigation, screen reader friendly, accessibility standards aware, focus state, semantic |
| 适用 | Government, healthcare, education, inclusive products, large audience, legal compliance, public |
| 不适用 | None - accessibility universal |

## 配色

主色：Measured high-contrast pairs (4.5:1 normal-text baseline; 7:1 enhanced target), simple primary, clear secondary, high luminosity (7:1+)

辅色：Symbol-based colors (not color-only), supporting patterns, inclusive combinations

## 设计令牌

```css
:root {
  --contrast-ratio: 7:1;
  --font-size-min: 16px;
  --focus-ring: 3-4px;
  --touch-target: 44x44px;
  --wcag-target: enhanced;
  --keyboard-accessible: true;
  --sr-test-required: true;
}
```

## 效果与动效

Clear focus rings (3-4px), ARIA labels, skip links, responsive design, reduced motion, 44x44px touch targets

## 实现清单

- complete-page conformance tested against the chosen target
- 7:1+ contrast checked
- Keyboard navigation tested
- Screen reader tested
- Focus visible 3-4px
- Semantic HTML used
- Touch targets 44x44px

## CSS 关键字

```text
color-contrast: 7:1+, font-size: 16px+, outline: 3-4px on :focus-visible, aria-label, role attributes, @media (prefers-reduced-motion), touch-target: 44x44px, cursor: pointer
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

Design toward enhanced accessibility criteria; verify complete-page conformance. Include: high contrast (7:1+), large text (16px+), keyboard navigation, screen reader compatibility, focus states visible (3-4px ring), semantic HTML, ARIA labels, skip links, reduced motion support (prefers-reduced-motion), 44x44px touch targets.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
