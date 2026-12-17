---
name: 76-claymorphism-mobile
description: "黏土拟态（移动）（Claymorphism (Mobile)）。多层柔影堆叠与糖果色弹性。适用于 Children education apps, teen social products, crypto gamification, creative tools, brand mascot-led apps；不用于 Serious enterprise, high-density data, editorial reading apps, fintech trust signals。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Claymorphism (Mobile) · 黏土拟态（移动）

## 定位

| 项 | 值 |
|---|---|
| 类型 | Mobile |
| 状态 | supplemental |
| 起源 | Consumer/Education |
| 复杂度 | High |
| 关键词 | claymorphism, clay, 3d, soft, bubbly, candy, playful, rounded, squish, tactile, inflate, silicone, haptic, spring |
| 适用 | Children education apps, teen social products, crypto gamification, creative tools, brand mascot-led apps |
| 不适用 | Serious enterprise, high-density data, editorial reading apps, fintech trust signals |
| 父风格 | claymorphism |

## 配色

主色：Vivid Violet #7C3AED, Hot Pink #DB2777

辅色：Canvas #F4F1FA, Soft Charcoal #332F3A, Emerald #10B981, Amber #F59E0B, Lavender-Gray #635F69

可直接取用的色值：`#7C3AED` `#DB2777` `#F4F1FA` `#332F3A` `#10B981` `#F59E0B` `#635F69` `#A78BFA`

## 设计令牌

```css
:root {
  --bg: #F4F1FA;
  --card-bg: rgba(255,255,255,0.7);
  --text: #332F3A;
  --muted: #635F69;
  --accent: #7C3AED;
  --accent2: #DB2777;
  --success: #10B981;
  --warning: #F59E0B;
  --radius-outer: 50px;
  --radius-card: 32px;
  --radius-button: 20px;
  --font-heading: Nunito Black;
  --font-body: DM Sans;
}
```

## 效果与动效

Multi-layer shadow stacks (nested View) to simulate clay depth, LinearGradient #A78BFA→#7C3AED buttons, borderRadius 40–50 outer / 32 cards / 20 buttons, Reanimated spring squish (scale 0.92 on press), BlurView glass-clay hybrid cards, floating blobs with slow ±20px drift, Haptics Light on every press

## 实现清单

- Background uses #F4F1FA (no pure white)
- Multi-layer clay shadow stack applied
- Cards use blurred glass-clay hybrid
- Buttons squish to scale 0.92 on press
- Spring physics on all interactions
- Nunito Black for headings
- Background blobs drifting
- Haptics on every press
- Nested border radius (card 32
- inner 24)
- Bento layout with hero span

## CSS 关键字

```text
backgroundColor: '#F4F1FA', cardBg: 'rgba(255,255,255,0.7)', textPrimary: '#332F3A', textMuted: '#635F69', accentPrimary: '#7C3AED', accentSecondary: '#DB2777', success: '#10B981', warning: '#F59E0B', radiusOuter: 50, radiusCard: 32, radiusButton: 20, shadowStack: 'nested View', gradientButton: ['#A78BFA', '#7C3AED'], springDamping: 10
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:high\|drivers:animation,large-images |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | react-native\|react-native-reanimated\|expo |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a Claymorphism (Mobile) mobile interface using claymorphism, clay, 3d, soft, bubbly, candy, playful, rounded. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
