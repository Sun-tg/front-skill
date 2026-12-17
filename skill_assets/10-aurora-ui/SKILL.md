---
name: 10-aurora-ui
description: "极光渐变（Aurora UI）。蓝紫青多层光晕、柔和模糊、冷色流体。适用于 Modern SaaS, creative agencies, branding, music platforms, lifestyle, premium products, hero sections；不用于 Data-heavy dashboards, critical accessibility, content-heavy where distraction issues。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Aurora UI · 极光渐变

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Vibrant gradients, smooth blend, Northern Lights effect, mesh gradient, luminous, atmospheric, abstract |
| 适用 | Modern SaaS, creative agencies, branding, music platforms, lifestyle, premium products, hero sections |
| 不适用 | Data-heavy dashboards, critical accessibility, content-heavy where distraction issues |

## 配色

主色：Complementary: Blue-Orange, Purple-Yellow, Electric Blue #0080FF, Magenta #FF1493, Cyan #00FFFF

辅色：Smooth transitions (Blue→Purple→Pink→Teal), iridescent effects, blend modes (screen, multiply)

可直接取用的色值：`#0080FF` `#FF1493` `#00FFFF`

## 设计令牌

```css
:root {
  --gradient-colors: complementary pairs;
  --animation-duration: 8-12s;
  --blend-mode: screen;
  --color-saturation: 1.2;
  --effect: iridescent;
  --loop-smooth: true;
}
```

## 效果与动效

Large flowing CSS/SVG gradients, subtle 8-12s animations, depth via color layering, smooth morph

## 实现清单

- Mesh/flowing gradients applied
- 8-12s animation loop
- Complementary colors used
- Smooth color transitions
- Iridescent effect subtle
- Text contrast verified

## CSS 关键字

```text
background: conic-gradient or radial-gradient with multiple stops, animation: @keyframes gradient (8-12s), background-size: 200% 200%, filter: saturate(1.2), blend-mode: screen or multiply
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|css-in-js |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Create a vibrant gradient interface inspired by Northern Lights with mesh gradients, smooth color blends, flowing animations. Use complementary color pairs (blue-orange, purple-yellow), flowing background gradients, subtle continuous animations (8-12s loops), iridescent effects.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
