---
name: 51-apple-native-experience
description: "Apple 原生体验（Apple Native Experience）。系统字体、分组列表、半透明材质与安全区。适用于 Native-feeling phone, tablet, and desktop apps, productivity tools, settings, forms, lists, media and utility products, responsive web apps adopting platform-aware behavior；不用于 Liquid Glass as the defining visual treatment, visionOS spatial interfaces, decorative blur or gradients, dense dashboards needing unrelated platform conventions, or web layouts that must behave identically on every platform。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Apple Native Experience · Apple 原生体验

## 定位

| 项 | 值 |
|---|---|
| 类型 | Platform/System |
| 状态 | active |
| 起源 | Apple Human Interface Guidelines, 2007-present |
| 复杂度 | Medium |
| 关键词 | apple native experience, native app, iOS, iPadOS, macOS, SwiftUI, UIKit, AppKit, Human Interface Guidelines, platform-aware, adaptive, semantic UI, system typography, native navigation |
| 适用 | Native-feeling phone, tablet, and desktop apps, productivity tools, settings, forms, lists, media and utility products, responsive web apps adopting platform-aware behavior |
| 不适用 | Liquid Glass as the defining visual treatment, visionOS spatial interfaces, decorative blur or gradients, dense dashboards needing unrelated platform conventions, or web layouts that must behave identically on every platform |
| 别名 | Apple Native\|Native Apple UI\|iOS-inspired interface |

## 配色

主色：Adaptive system backgrounds and grouped surfaces; semantic accent, label, separator, fill, and destructive colors; avoid hard-coded appearance assumptions

辅色：Secondary and tertiary labels, grouped content surfaces, control fills, accessible accent states, light/dark semantic mapping

## 设计令牌

```css
:root {
  --color-bg: semantic system background;
  --color-surface: grouped surface;
  --color-label-primary: semantic primary label;
  --color-label-secondary: semantic secondary label;
  --color-accent: platform accent;
  --color-separator: semantic separator;
  --font-body: system-ui;
  --space-unit: 4px;
  --radius-control: 10px;
  --touch-target: 44px;
  --motion-duration: 150-300ms;
  --focus-ring: 2px;
}
```

## 效果与动效

Content-first hierarchy, system typography roles, 8pt-aligned spacing, restrained borders and shadows, platform-appropriate corner radii, SF Symbols-style consistent icons, adaptive light/dark appearance, purposeful 150-300ms transitions, reduced-motion and reduced-transparency fallbacks

## 实现清单

- Use semantic roles for navigation bars
- tab bars
- sidebars
- toolbars
- buttons
- segmented controls
- toggles
- text/search fields
- sheets
- popovers
- menus
- alerts
- lists
- and grouped content; preserve safe areas; provide keyboard and screen-reader semantics; verify light/dark contrast; test phone
- tablet
- desktop
- reduced motion
- and reduced transparency

## CSS 关键字

```text
system-ui, -apple-system, BlinkMacSystemFont, SF Pro, SF Symbols, semantic color tokens, color-scheme: light dark, env(safe-area-inset-*), :focus-visible, @media (prefers-reduced-motion), @media (prefers-contrast), min-width: 44px, border-radius: 10-16px, transition: 150-300ms ease-out
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:moderate\|drivers:animation |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion,semantic-controls,44px-targets |
| 移动端 | native |
| 转化导向 | ◐ Medium |
| 框架兼容 | swiftui\|uikit\|appkit\|react-native\|custom |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design an Apple Native Experience interface with system typography, semantic adaptive colors, platform-aware navigation, accessible controls, grouped lists, sheets, popovers, purposeful transitions, and responsive behavior across phone, tablet, desktop, and web. Do not require Liquid Glass, blur, or gradients.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
