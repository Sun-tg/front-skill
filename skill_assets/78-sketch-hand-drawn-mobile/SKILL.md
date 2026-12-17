---
name: 78-sketch-hand-drawn-mobile
description: "手绘草图（移动）（Sketch Hand-Drawn (Mobile)）。不规则圆角、马克笔红与纸纹。适用于 Low-fidelity prototyping, creative brands, children/picturebook apps, education tools, journaling apps, gamified puzzles；不用于 Enterprise dashboards, high-density data tables, fintech precision tools, medical or legal apps。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Sketch Hand-Drawn (Mobile) · 手绘草图（移动）

## 定位

| 项 | 值 |
|---|---|
| 类型 | Mobile |
| 状态 | supplemental |
| 起源 | Creative/Education |
| 复杂度 | Medium |
| 关键词 | sketch, hand-drawn, handwriting, wobbly, imperfect, paper, kalam, organic, collage, post-it, tape, offset shadow, scribble |
| 适用 | Low-fidelity prototyping, creative brands, children/picturebook apps, education tools, journaling apps, gamified puzzles |
| 不适用 | Enterprise dashboards, high-density data tables, fintech precision tools, medical or legal apps |
| 别名 | Sketch Hand-Drawn |
| 父风格 | anti-polish-raw-aesthetic |

## 配色

主色：Red Marker #FF4D4D, Pencil Black #2D2D2D

辅色：Warm Paper #FDFBF7, Old Paper #E5E0D8, Blue Ballpoint #2D5DA1, Post-it Yellow #FFF9C4

可直接取用的色值：`#FF4D4D` `#2D2D2D` `#FDFBF7` `#E5E0D8` `#2D5DA1` `#FFF9C4` `#FFFFFF`

## 设计令牌

```css
:root {
  --bg: #FDFBF7;
  --text: #2D2D2D;
  --accent-red: #FF4D4D;
  --accent-blue: #2D5DA1;
  --postit: #FFF9C4;
  --border-width: 3px;
  --shadow-offset: 4px 4px;
  --font-heading: Kalam Bold;
  --font-body: Patrick Hand;
  --rotation-card: -1deg to 1deg;
}
```

## 效果与动效

Wobbly borderRadius (unique per corner: 15/25/20/10), borderWidth 2–3 solid/dashed, hard offset shadow via rear View (4px,4px) #2D2D2D, Kalam Bold headings, PatrickHand Regular body, slight rotation (-1deg/1deg) on cards, absolute SVG scribble overlays (arrows/tape/tacks), jiggle -2deg↔2deg on error, LayoutAnimation spring on layout changes, Haptics on press, paper texture repeating background

## 实现清单

- Warm paper background texture applied
- Kalam Bold headings
- Wobbly corner radii on all cards
- Hard offset shadow View (not blur)
- Cards slightly rotated
- Button press shifts to cover shadow
- SVG tape/tack decorations
- PatrickHand for inputs
- Jiggle error animation
- Minimum 48x48 touch targets

## CSS 关键字

```text
backgroundColor: '#FDFBF7', cardBg: '#FFFFFF', textPrimary: '#2D2D2D', accentRed: '#FF4D4D', accentBlue: '#2D5DA1', accentYellow: '#FFF9C4', border: '#2D2D2D', shadowView: 'offset 4px 4px #2D2D2D', wobblyRadius: [15,25,20,10], fontHeading: 'Kalam-Bold', fontBody: 'PatrickHand-Regular'
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✗ Low-Conversion |
| 框架兼容 | react-native\|react-native-reanimated\|expo |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a Sketch Hand-Drawn (Mobile) mobile interface using sketch, hand-drawn, handwriting, wobbly, imperfect, paper, kalam, organic. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
