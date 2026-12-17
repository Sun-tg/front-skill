---
name: 43-3d-product-preview
description: "3D 产品预览（3D Product Preview）。产品为主角、中性浅灰承托、大留白环绕。适用于 E-commerce, furniture, fashion, automotive, electronics, jewelry, product configurators；不用于 Content-heavy sites, blogs, dashboards, low-bandwidth, accessibility-critical。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# 3D Product Preview · 3D 产品预览

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2025+ E-commerce 3D |
| 复杂度 | High |
| 关键词 | 360 product view, rotatable, zoomable, touch-to-spin, AR preview, product configurator, interactive 3D model |
| 适用 | E-commerce, furniture, fashion, automotive, electronics, jewelry, product configurators |
| 不适用 | Content-heavy sites, blogs, dashboards, low-bandwidth, accessibility-critical |

## 配色

主色：Product-dependent, neutral backgrounds: Soft Grey #E8E8E8, Pure White #FFFFFF

辅色：Shadow gradients, reflection planes, environment lighting colors, accent highlights

可直接取用的色值：`#E8E8E8` `#FFFFFF` `#F5F5F5` `#3B82F6`

## 设计令牌

```css
:root {
  --canvas-bg: #F5F5F5;
  --hotspot-color: #3B82F6;
  --loading-spinner: primary;
  --rotation-speed: 0.5;
  --zoom-min: 0.5;
  --zoom-max: 2;
}
```

## 效果与动效

Drag-to-rotate, pinch-to-zoom, spin animation, AR placement, material switching, smooth orbit controls

## 实现清单

- 3D model loads fast
- Rotation smooth
- Zoom works (pinch/scroll)
- AR button functional
- Colors switchable
- Mobile touch works

## CSS 关键字

```text
Three.js or model-viewer, OrbitControls, touch events for rotation, WebXR for AR, canvas with WebGL, loading placeholder, LOD for performance, environment lighting
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | conditional |
| 深色模式 | conditional |
| 性能 | cost:high\|drivers:animation,large-images |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ✓ Very High |
| 框架兼容 | threejs\|model-viewer\|spline |
| 首选模式 | auto |
| RTL 支持 | partial |

## 提示词素材

Design a 3D product preview interface. Use: 360° rotation, drag-to-spin, pinch-to-zoom, AR preview button, material/color switcher, hotspot annotations, orbit controls, product configurator, smooth rendering.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
