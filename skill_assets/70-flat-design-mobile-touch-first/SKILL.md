---
name: 70-flat-design-mobile-touch-first
description: "扁平设计（触控优先）（Flat Design Mobile (Touch-First)）。纯二维色块、零阴影与 48px 触控目标。适用于 Cross-platform apps (iOS+Android parity), information-dense dashboards, system UI, brand illustration, onboarding flows, marketing pages, icon design；不用于 Ultra-premium contexts needing depth/shadow, dark-mode-first products, contexts where flat design reads as unfinished or sterile。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Flat Design Mobile (Touch-First) · 扁平设计（触控优先）

## 定位

| 项 | 值 |
|---|---|
| 类型 | Mobile |
| 状态 | supplemental |
| 起源 | 2010s–2020s Flat Mobile |
| 复杂度 | Low |
| 关键词 | flat, 2D, no shadow, color blocking, geometric, bold, poster, icon, touch-first, minimal, clean, tailored, cross-platform |
| 适用 | Cross-platform apps (iOS+Android parity), information-dense dashboards, system UI, brand illustration, onboarding flows, marketing pages, icon design |
| 不适用 | Ultra-premium contexts needing depth/shadow, dark-mode-first products, contexts where flat design reads as unfinished or sterile |
| 父风格 | flat-design |

## 配色

主色：Blue #3B82F6, Emerald #10B981

辅色：Background #FFFFFF, Surface #F3F4F6, Text #111827, Amber #F59E0B, Border #E5E7EB

可直接取用的色值：`#3B82F6` `#10B981` `#FFFFFF` `#F3F4F6` `#111827` `#F59E0B` `#E5E7EB`

## 设计令牌

```css
:root {
  --bg: #FFFFFF;
  --surface: #F3F4F6;
  --fg: #111827;
  --primary: #3B82F6;
  --secondary: #10B981;
  --accent: #F59E0B;
  --border: #E5E7EB;
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-pill: 999px;
  --shadow: none;
  --elevation: 0;
  --touch-target: 48px;
  --spacing: 4 8 16 24 32 48;
}
```

## 效果与动效

Immediate press feedback (scale 0.97, no delay), color section blocking (full-width contrasting View), zero elevation/shadow, solid icon containers (colored squares/circles), geometric low-opacity shape overlays, bottom tabs solid fill (no floating)

## 实现清单

- Zero elevation AND shadowOpacity on all elements
- Color-blocking sections (not borders)
- All touch targets ≥ 48×48
- No gradients on flat elements
- Icons inside solid colored containers
- Pressable scale feedback
- Geometric shapes as bg decoration
- Bold flat bottom tabs (no floating)
- Primary headlines much larger than body
- 4pt spacing system throughout

## CSS 关键字

```text
shadowOpacity: 0, elevation: 0, borderRadius: 6/12/999, height: 48 minimum touch targets, spacing: 4/8/16/24/32/48 system, backgroundColor (section blocking), Pressable scale: pressed ? 0.97 : 1, fontWeight: '800' heads / '600' sub / '400' body, letterSpacing: -0.5 heads / 1 labels, textTransform: 'uppercase' labels, strokeWidth={2.5} icons, borderWidth: 3/4 for featured CTAs
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | react-native\|expo\|nativewind\|flutter\|swiftui |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a Flat Design Mobile (Touch-First) mobile interface using flat, 2D, no shadow, color blocking, geometric, bold, poster, icon. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
