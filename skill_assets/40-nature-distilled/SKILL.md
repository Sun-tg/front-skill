---
name: 40-nature-distilled
description: "自然提炼（Nature Distilled）。陶土沙色奶油、温暖低饱和、柔和圆角。适用于 Wellness brands, sustainable products, artisan goods, organic food, spa/beauty, home decor；不用于 Tech startups, gaming, nightlife, corporate finance, high-energy brands。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Nature Distilled · 自然提炼

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2025+ Handmade Warmth |
| 复杂度 | Low |
| 关键词 | Muted earthy, skin tones, wood, soil, sand, terracotta, warmth, organic materials, handmade warmth |
| 适用 | Wellness brands, sustainable products, artisan goods, organic food, spa/beauty, home decor |
| 不适用 | Tech startups, gaming, nightlife, corporate finance, high-energy brands |

## 配色

主色：Terracotta #C67B5C, Sand Beige #D4C4A8, Warm Clay #B5651D, Soft Cream #F5F0E1

辅色：Earth Brown #8B4513, Olive Green #6B7B3C, Warm Stone #9C8B7A, muted gradients

可直接取用的色值：`#C67B5C` `#D4C4A8` `#B5651D` `#F5F0E1` `#8B4513` `#6B7B3C` `#9C8B7A`

## 设计令牌

```css
:root {
  --terracotta: #C67B5C;
  --sand-beige: #D4C4A8;
  --warm-clay: #B5651D;
  --soft-cream: #F5F0E1;
  --olive-green: #6B7B3C;
  --grain-opacity: 0.1;
}
```

## 效果与动效

Subtle parallax, natural easing (ease-out), texture overlays, grain effects, soft shadows

## 实现清单

- Earth tones dominant
- Warm feel achieved
- Textures subtle
- Handmade quality
- Sustainable messaging
- Calming aesthetic

## CSS 关键字

```text
background: warm earth tones, color: #C67B5C #D4C4A8 #6B7B3C, border-radius: organic (varied), box-shadow: soft natural, texture overlays (grain), font: humanist sans-serif
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|css |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design with nature distilled aesthetic. Use: muted earthy colors (terracotta, sand, olive), organic materials feel, warm tones, handmade warmth, natural textures, artisan quality, sustainable vibe, soft gradients.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
