---
name: 50-spectrum-design-system
description: "Adobe Spectrum。紧凑企业级密度、深色侧栏、语义化状态色。适用于 Creative tools, media workflows, document products, and Adobe-adjacent enterprise software；不用于 Consumer brands that do not need dense professional-tool conventions。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Adobe Spectrum

## 定位

| 项 | 值 |
|---|---|
| 类型 | Platform/System |
| 状态 | active |
| 起源 | Adobe Spectrum |
| 复杂度 | Medium |
| 关键词 | adobe spectrum, creative tools, enterprise, content creation, tokenized, cross-platform |
| 适用 | Creative tools, media workflows, document products, and Adobe-adjacent enterprise software |
| 不适用 | Consumer brands that do not need dense professional-tool conventions |
| 别名 | Spectrum\|Adobe Spectrum Design System |

## 配色

主色：Spectrum semantic colors with product-specific accents

辅色：System semantic tokens; product brand accents

## 设计令牌

```text
--color-primary, --color-surface, --color-on-surface, --radius-control, --motion-duration, --focus-ring
```

## 效果与动效

Layered depth and restrained professional motion

## 实现清单

- Use official tokens and components; preserve platform conventions; test keyboard
- contrast
- zoom
- motion preferences
- and responsive behavior

## CSS 关键字

```text
design tokens, semantic color, component states, focus-visible, reduced motion
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ◐ Medium |
| 框架兼容 | spectrum-web-components\|react-spectrum |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design an Adobe Spectrum professional tool with tokenized color, precise hierarchy, dense but legible controls, strong focus states, and cross-platform component consistency.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
