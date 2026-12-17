---
name: 86-interactive-product-demo
description: "已废弃，替代项：product-demo-features。交互式产品演示（Interactive Product Demo）。16:9 演示层、悬停揭示与步骤指示。适用于 SaaS platforms, tool/software products, productivity apps landing pages, developer tools, productivity software；不用于 Simple services, consulting, non-digital products, complexity-averse audiences。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Interactive Product Demo · 交互式产品演示

## 定位

| 项 | 值 |
|---|---|
| 类型 | Landing Page |
| 状态 | deprecated |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Embedded product mockup/video, interactive elements, product walkthrough, step-by-step guides, hover-to-reveal features, embedded demos |
| 适用 | SaaS platforms, tool/software products, productivity apps landing pages, developer tools, productivity software |
| 不适用 | Simple services, consulting, non-digital products, complexity-averse audiences |

## 配色

主色：Primary brand, interface colors matching product, demo highlight colors for interactive elements

辅色：Product UI colors, tutorial step colors (numbered progression), hover state indicators

## 设计令牌

```css
:root {
  --video-aspect-ratio: 16/9;
  --overlay-bg: rgba(0,0,0,0.7);
  --step-indicator-size: 32px;
  --play-button-size: 80px;
  --transition-duration: 300ms;
}
```

## 效果与动效

Product animation playback, step progression animations, hover reveal effects, smooth zoom on interaction

## 实现清单

- Demo video loads fast
- Fallback for no-JS
- Step indicators clear
- Hover states obvious
- Mobile touch friendly
- Demo CTA prominent

## CSS 关键字

```text
video element with controls, position: relative for overlays, hover reveal (opacity transition), step indicators, modal for full demo, screenshot lightbox, play button overlay
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ Very High |
| 框架兼容 | tailwind\|bootstrap |
| 首选模式 | auto |
| RTL 支持 | partial |

## 提示词素材

Design an interactive demo landing page. Use: embedded product mockup, video walkthrough, step-by-step guide, hover-to-reveal features, live demo button, screenshot carousel, feature highlights on interaction.

## 替代关系

| 项 | 值 |
|---|---|
| 替代域 | landing |
| 替代标识 | product-demo-features |

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
