---
name: 45-vintage-analog-retro-film
description: "复古模拟 / 胶片（Vintage Analog / Retro Film）。奶油褪色、暖棕调、颗粒与齿孔质感。适用于 Photography portfolios, music/vinyl brands, vintage fashion, nostalgia marketing, film industry, cafes；不用于 Modern tech, SaaS, healthcare, children's apps, corporate enterprise。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Vintage Analog / Retro Film · 复古模拟 / 胶片

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 1970s-90s Analog Revival |
| 复杂度 | Medium |
| 关键词 | Film grain, VHS, cassette tape, polaroid, analog warmth, faded colors, light leaks, vintage photography |
| 适用 | Photography portfolios, music/vinyl brands, vintage fashion, nostalgia marketing, film industry, cafes |
| 不适用 | Modern tech, SaaS, healthcare, children's apps, corporate enterprise |

## 配色

主色：Faded Cream #F5E6C8, Warm Sepia #D4A574, Muted Teal #4A7B7C, Soft Pink #E8B4B8

辅色：Grain overlays, light leak oranges, shadow blues, vintage paper tones, desaturated accents

可直接取用的色值：`#F5E6C8` `#D4A574` `#4A7B7C` `#E8B4B8`

## 设计令牌

```css
:root {
  --sepia-amount: 20%;
  --contrast: 1.1;
  --saturation: 0.8;
  --grain-opacity: 0.15;
  --light-leak-color: rgba(255,200,100,0.2);
  --warm-tint: #F5E6C8;
}
```

## 效果与动效

Film grain overlay, VHS tracking effect, polaroid shake, fade-in transitions, light leak animations

## 实现清单

- Film grain visible
- Colors faded/warm
- Light leaks present
- Nostalgic feel achieved
- Performance with filters
- Images look vintage

## CSS 关键字

```text
filter: sepia() contrast() saturate(0.8), background: noise texture overlay, animation: VHS tracking (transform skew), light leak gradient overlay, border for polaroid frame, grain via SVG filter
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
| 框架兼容 | custom\|canvas |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design with vintage analog film aesthetic. Use: film grain overlay, faded/desaturated colors, warm sepia tones, light leaks, VHS tracking effect, polaroid frame, analog warmth, nostalgic photography feel.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
