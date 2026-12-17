---
name: 67-saas-mobile-high-tech-boutique
description: "SaaS 移动（高科技精品）（SaaS Mobile (High-Tech Boutique)）。电光蓝渐变按钮与玻璃卡片。适用于 B2B SaaS mobile dashboards, fintech apps, developer tool mobile companions, marketing analytics apps, HR/operations apps, modern business productivity；不用于 Pure consumer entertainment, children's apps, highly decorative lifestyle apps, contexts where Electric Blue feels too corporate。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# SaaS Mobile (High-Tech Boutique) · SaaS 移动（高科技精品）

## 定位

| 项 | 值 |
|---|---|
| 类型 | Mobile |
| 状态 | supplemental |
| 起源 | 2020s SaaS Mobile |
| 复杂度 | Medium |
| 关键词 | saas, electric blue, gradient, fintech, spring animation, dual font, glassmorphism, boutique, premium, calistoga, inter, mono, tactile, haptic, bento |
| 适用 | B2B SaaS mobile dashboards, fintech apps, developer tool mobile companions, marketing analytics apps, HR/operations apps, modern business productivity |
| 不适用 | Pure consumer entertainment, children's apps, highly decorative lifestyle apps, contexts where Electric Blue feels too corporate |
| 父风格 | soft-ui-evolution |

## 配色

主色：Electric Blue #0052FF, Gradient End #4D7CFF

辅色：Background #FAFAFA, Foreground #0F172A, Muted #F1F5F9, Card #FFFFFF, Border #E2E8F0

可直接取用的色值：`#0052FF` `#4D7CFF` `#FAFAFA` `#0F172A` `#F1F5F9` `#FFFFFF` `#E2E8F0`

## 设计令牌

```css
:root {
  --bg: #FAFAFA;
  --fg: #0F172A;
  --muted: #F1F5F9;
  --accent: #0052FF;
  --accent-sec: #4D7CFF;
  --card: #FFFFFF;
  --border: #E2E8F0;
  --radius: 16px;
  --shadow: shadowOpacity 0.1 shadowRadius 10;
  --spring: mass 1 damping 15 stiffness 120;
  --font-display: Calistoga;
  --font-body: Inter;
  --font-mono: JetBrains Mono;
}
```

## 效果与动效

Spring animations (mass:1 damping:15 stiffness:120); gradient buttons (0052FF→4D7CFF); scale press 0.96→1.0 with haptics; floating FAB with gentle bobbing (Reanimated); glassmorphism BlurView navigation bars; staggered fade-in entrance (Y:20→0 + opacity:0→1); pulsing status dot on section badges; layout transitions (LayoutAnimation or Reanimated entering)

## 实现清单

- SafeAreaView wraps all screens
- All touch targets ≥ 44×44px
- Spring config used for all transitions
- Gradient buttons (not flat)
- Haptic on every Pressable
- Section badges with PulseDot
- Staggered entrance animation on screen mount
- JetBrains Mono for data labels
- Calistoga for hero headlines
- Elevation/shadow on cards

## CSS 关键字

```text
borderRadius: 16 (buttons/cards), LinearGradient colors={['#0052FF','#4D7CFF']}, shadowOpacity: 0.1, shadowRadius: 10, elevation: 4, Haptics.impactAsync(ImpactFeedbackStyle.Light) on press, withSpring({mass:1, damping:15, stiffness:120}), withTiming Y:20→0 opacity:0→1 staggered entrance, LayoutAnimation.configureNext for list updates, BlurView on nav bars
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
| 框架兼容 | react-native\|expo\|nativewind\|swiftui\|flutter |
| 首选模式 | auto |
| RTL 支持 | partial |

## 提示词素材

Design a SaaS Mobile (High-Tech Boutique) mobile interface using saas, electric blue, gradient, fintech, spring animation, dual font, glassmorphism, boutique. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
