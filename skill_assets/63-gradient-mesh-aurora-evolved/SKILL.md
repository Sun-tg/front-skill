---
name: 63-gradient-mesh-aurora-evolved
description: "网格渐变与极光进阶（Gradient Mesh / Aurora Evolved）。多色网格融合、流动色变与虹彩。适用于 Hero sections, backgrounds, creative brands, music platforms, fashion, lifestyle, premium products；不用于 Data interfaces, text-heavy content, accessibility-critical, conservative brands。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Gradient Mesh / Aurora Evolved · 网格渐变与极光进阶

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | supplemental |
| 起源 | 2025+ Gradient Evolution |
| 复杂度 | Medium |
| 关键词 | Complex gradients, mesh gradients, multi-color blend, aurora effect, flowing colors, iridescent, holographic, prismatic |
| 适用 | Hero sections, backgrounds, creative brands, music platforms, fashion, lifestyle, premium products |
| 不适用 | Data interfaces, text-heavy content, accessibility-critical, conservative brands |
| 父风格 | aurora-ui |

## 配色

主色：Multi-stop gradients: Cyan #00FFFF, Magenta #FF00FF, Yellow #FFFF00, Blue #0066FF, Green #00FF66

辅色：Complementary mesh points, smooth color transitions, iridescent overlays, chromatic shifts

可直接取用的色值：`#00FFFF` `#FF00FF` `#FFFF00` `#0066FF` `#00FF66`

## 设计令牌

```css
:root {
  --mesh-color-1: #00FFFF;
  --mesh-color-2: #FF00FF;
  --mesh-color-3: #FFFF00;
  --mesh-color-4: #00FF66;
  --flow-duration: 10s;
  --shimmer-intensity: 0.3;
}
```

## 效果与动效

CSS mesh-gradient (experimental), SVG gradients, canvas gradients, smooth color morphing, flowing animation

## 实现清单

- Mesh gradient visible
- Colors flow smoothly
- Aurora effect achieved
- Performance acceptable
- Text remains readable
- Mobile renders ok

## CSS 关键字

```text
background: conic-gradient or mesh (SVG), animation: gradient flow (background-position), filter: hue-rotate for shimmer, mix-blend-mode: screen, canvas for complex mesh, multiple gradient layers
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
| 框架兼容 | css\|svg\|canvas |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design with gradient mesh aurora effect. Use: multi-color mesh gradients, flowing color transitions, aurora/northern lights feel, iridescent overlays, holographic shimmer, prismatic effects, smooth color morphing.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
