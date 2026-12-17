---
name: 05-3d-and-hyperrealism
description: "3D 超写实（3D & Hyperrealism）。深度分层、金属与宝石色、体积光。适用于 Gaming, product showcase, immersive experiences, high-end e-commerce, architectural viz, VR/AR；不用于 Low-end mobile, performance-limited, critical accessibility, data tables/forms。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# 3D & Hyperrealism · 3D 超写实

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Modern |
| 复杂度 | High |
| 关键词 | Depth, realistic textures, 3D models, spatial navigation, tactile, skeuomorphic elements, rich detail, immersive |
| 适用 | Gaming, product showcase, immersive experiences, high-end e-commerce, architectural viz, VR/AR |
| 不适用 | Low-end mobile, performance-limited, critical accessibility, data tables/forms |

## 配色

主色：Deep Navy #001F3F, Forest Green #228B22, Burgundy #800020, Gold #FFD700, Silver #C0C0C0

辅色：Complex gradients (5-10 stops), realistic lighting, shadow variations (20-40% darker)

可直接取用的色值：`#001F3F` `#228B22` `#800020` `#FFD700` `#C0C0C0`

## 设计令牌

```css
:root {
  --perspective: 1000px;
  --parallax-layers: 5;
  --lighting-intensity: realistic;
  --shadow-depth: 20-40%;
  --animation-duration: 300-400ms;
}
```

## 效果与动效

WebGL/Three.js 3D, realistic shadows (layers), physics lighting, parallax (3-5 layers), smooth 3D (300-400ms)

## 实现清单

- WebGL/Three.js integrated
- 3D models loaded
- Parallax 3-5 layers
- Realistic lighting verified
- Complex shadows rendered
- Physics animation smooth 300-400ms

## CSS 关键字

```text
transform: translate3d, perspective: 1000px, WebGL canvas, Three.js/Babylon.js library, box-shadow: complex multi-layer, background: complex gradients, filter: drop-shadow()
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | conditional |
| 深色模式 | conditional |
| 性能 | cost:high\|drivers:animation,large-images |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | not-recommended |
| 转化导向 | ◐ Medium |
| 框架兼容 | threejs\|react-three-fiber\|custom |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Build an immersive 3D interface using realistic textures, 3D models (Three.js/Babylon.js), complex shadows, realistic lighting, parallax scrolling (3-5 layers), physics-based motion. Include skeuomorphic elements with tactile detail.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
