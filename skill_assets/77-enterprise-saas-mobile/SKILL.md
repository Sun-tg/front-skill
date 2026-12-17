---
name: 77-enterprise-saas-mobile
description: "企业级 SaaS（移动）（Enterprise SaaS (Mobile)）。靛紫渐变与克制的彩色卡片阴影。适用于 B2B backend management, productivity tools, government and finance mobile apps, SaaS companion apps, enterprise dashboards；不用于 Pure consumer entertainment, Gen-Z youth apps, gaming UI, ultra-minimal editorial。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Enterprise SaaS (Mobile) · 企业级 SaaS（移动）

## 定位

| 项 | 值 |
|---|---|
| 类型 | Mobile |
| 状态 | supplemental |
| 起源 | Enterprise/SaaS |
| 复杂度 | High |
| 关键词 | enterprise, saas, b2b, professional, indigo, violet, gradient, polished, trustworthy, clean, approachable, spring, haptic |
| 适用 | B2B backend management, productivity tools, government and finance mobile apps, SaaS companion apps, enterprise dashboards |
| 不适用 | Pure consumer entertainment, Gen-Z youth apps, gaming UI, ultra-minimal editorial |
| 父风格 | soft-ui-evolution |

## 配色

主色：Indigo #4F46E5, Violet #7C3AED

辅色：Slate 50 #F8FAFC, White #FFFFFF, Slate 900 #0F172A, Slate 500 #64748B, Emerald #10B981, Slate 200 #E2E8F0

可直接取用的色值：`#4F46E5` `#7C3AED` `#F8FAFC` `#FFFFFF` `#0F172A` `#64748B` `#10B981` `#E2E8F0`

## 设计令牌

```css
:root {
  --bg: #F8FAFC;
  --surface: #FFFFFF;
  --text: #0F172A;
  --muted: #64748B;
  --primary: #4F46E5;
  --secondary: #7C3AED;
  --success: #10B981;
  --border: #E2E8F0;
  --radius-card: 16px;
  --radius-pill: 999px;
  --radius-input: 8px;
  --shadow-card: rgba(79,70,229,0.08);
  --font: Plus Jakarta Sans;
}
```

## 效果与动效

Indigo→Violet gradient primary CTAs + active tab highlights, colored card shadows rgba(79,70,229,0.08), pill buttons or 12pt radius, full-width CTA at screen bottom, spring press scale 0.97, floating label inputs with animated focus border, skeletal loading pulses (Indigo/Slate tint), Bottom Sheets with drag dismiss, swipe-to-action list cards, scroll-linked title collapse

## 实现清单

- Background #F8FAFC applied
- Indigo→Violet gradient on primary CTA
- Colored card shadows (not gray)
- Plus Jakarta Sans typography
- Floating label inputs with Indigo focus
- Scale 0.97 press with haptic Medium
- Bottom Tab Navigation implemented
- Safe Area strict compliance
- Skeletal loading placeholders
- Reduced Motion fallback

## CSS 关键字

```text
backgroundColor: '#F8FAFC', surfaceBg: '#FFFFFF', textPrimary: '#0F172A', textMuted: '#64748B', primary: '#4F46E5', secondary: '#7C3AED', success: '#10B981', border: '#E2E8F0', radiusCard: 16, radiusButton: 999, radiusInput: 8, shadowCard: 'rgba(79,70,229,0.08)', gradientPrimary: ['#4F46E5', '#7C3AED'], screenPadding: 20
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | react-native\|react-native-reanimated\|nativewind |
| 首选模式 | auto |
| RTL 支持 | partial |

## 提示词素材

Design a Enterprise SaaS (Mobile) mobile interface using enterprise, saas, b2b, professional, indigo, violet, gradient, polished. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
