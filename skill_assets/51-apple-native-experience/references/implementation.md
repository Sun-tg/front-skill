# Apple Native Experience · 实现规则

## 适用场景

Native-feeling phone, tablet, and desktop apps, productivity tools, settings, forms, lists, media and utility products, responsive web apps adopting platform-aware behavior

## 禁用场景

Liquid Glass as the defining visual treatment, visionOS spatial interfaces, decorative blur or gradients, dense dashboards needing unrelated platform conventions, or web layouts that must behave identically on every platform

## 关键词索引

apple native experience, native app, iOS, iPadOS, macOS, SwiftUI, UIKit, AppKit, Human Interface Guidelines, platform-aware, adaptive, semantic UI, system typography, native navigation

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

## 提示词素材

Design an Apple Native Experience interface with system typography, semantic adaptive colors, platform-aware navigation, accessible controls, grouped lists, sheets, popovers, purposeful transitions, and responsive behavior across phone, tablet, desktop, and web. Do not require Liquid Glass, blur, or gradients.
