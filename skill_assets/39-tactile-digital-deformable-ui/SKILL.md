---
name: 39-tactile-digital-deformable-ui
description: "触感数字化 / 可形变界面（Tactile Digital / Deformable UI）。金属渐变、果冻质感、按压形变反馈。适用于 Modern mobile apps, playful brands, entertainment, gaming UI, consumer products, interactive demos；不用于 Enterprise software, data dashboards, accessibility-critical, professional tools。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Tactile Digital / Deformable UI · 触感数字化 / 可形变界面

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2025+ Tactile Era |
| 复杂度 | Medium |
| 关键词 | Jelly buttons, chrome, clay, squishy, deformable, bouncy, physical, tactile feedback, press response |
| 适用 | Modern mobile apps, playful brands, entertainment, gaming UI, consumer products, interactive demos |
| 不适用 | Enterprise software, data dashboards, accessibility-critical, professional tools |

## 配色

主色：Gradient metallics, Chrome Silver #C0C0C0, Jelly Pink #FF9ECD, Soft Blue #87CEEB

辅色：Glossy highlights, shadow depth, reflection effects, material-specific colors

可直接取用的色值：`#C0C0C0` `#FF9ECD` `#87CEEB`

## 设计令牌

```css
:root {
  --press-scale: 0.95;
  --bounce-duration: 400ms;
  --spring-stiffness: 300;
  --spring-damping: 20;
  --material-glossy: linear-gradient(135deg, white 0%, transparent 60%);
  --depth-shadow: 0 10px 30px rgba(0,0,0,0.2);
}
```

## 效果与动效

Press deformation (scale + squish), bounce-back (cubic-bezier), material response, haptic-like feedback, spring physics

## 实现清单

- Press effect visible
- Bounce-back smooth
- Material feels tactile
- Spring physics tuned
- Mobile touch responsive
- Reduced motion option

## CSS 关键字

```text
transform: scale(0.95) on active, animation: bounce (cubic-bezier(0.34, 1.56, 0.64, 1)), box-shadow: inset for press, filter: brightness on press, spring physics (react-spring/framer-motion)
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ Very High |
| 框架兼容 | framer-motion\|react-spring\|gsap |
| 首选模式 | auto |
| RTL 支持 | partial |

## 提示词素材

Design a tactile deformable interface. Use: jelly/squishy buttons, press deformation effect, bounce-back animations, chrome/clay materials, spring physics, haptic-like feedback, material response, 3D depth on interaction.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
