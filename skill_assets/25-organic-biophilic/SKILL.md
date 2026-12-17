---
name: 25-organic-biophilic
description: "有机亲生物（Organic Biophilic）。土绿米色、非对称有机圆角、自然材质联想。适用于 Wellness apps, sustainability brands, eco products, health apps, meditation, organic food brands；不用于 Tech-focused products, gaming, industrial, urban brands。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Organic Biophilic · 有机亲生物

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Sustainable |
| 复杂度 | Low |
| 关键词 | Nature, organic shapes, green, sustainable, rounded, flowing, wellness, earthy, natural textures |
| 适用 | Wellness apps, sustainability brands, eco products, health apps, meditation, organic food brands |
| 不适用 | Tech-focused products, gaming, industrial, urban brands |

## 配色

主色：#228B22 (Forest Green), #8B4513 (Earth Brown), #87CEEB (Sky Blue), #F5F5DC (Beige)

辅色：Natural gradients, earth tones, sky blues, organic textures, wood/stone colors

可直接取用的色值：`#228B22` `#8B4513` `#87CEEB` `#F5F5DC`

## 设计令牌

```css
:root {
  --forest-green: #228B22;
  --earth-brown: #8B4513;
  --sky-blue: #87CEEB;
  --cream-bg: #F5F5DC;
  --organic-radius: 24px;
  --shadow-soft: 0 8px 32px rgba(0,0,0,0.08);
}
```

## 效果与动效

Rounded corners (16-24px), organic curves (border-radius variations), natural shadows, flowing SVG shapes

## 实现清单

- Earth tones dominant
- Organic curves present
- Natural textures subtle
- Green accents
- Rounded everywhere
- Calming feel

## CSS 关键字

```text
border-radius: 16-24px (varied), background: earth tones, SVG organic shapes (blob), box-shadow: natural soft, color: #228B22 #8B4513 #87CEEB, texture overlays (subtle)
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
| 框架兼容 | tailwind\|css |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a biophilic organic interface. Use: nature-inspired colors (greens, browns), organic curved shapes, rounded corners (16-24px), natural textures (wood, stone), flowing SVG elements, wellness aesthetic, earthy palette.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
