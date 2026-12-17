---
name: 73-academia-scholarly-mobile
description: "学院派（移动）（Academia (Scholarly Mobile)）。桃花心木、羊皮纸与黄铜衬线。适用于 Knowledge management apps, deep reading tools, ritual-heavy personal brands, lore-heavy RPG/roleplay apps, culture-specific community platforms；不用于 Hyper-modern tech dashboards, neon/glassmorphism, playful Gen Z branding。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Academia (Scholarly Mobile) · 学院派（移动）

## 定位

| 项 | 值 |
|---|---|
| 类型 | Mobile |
| 状态 | supplemental |
| 起源 | Timeless Scholarly |
| 复杂度 | High |
| 关键词 | academia, library, mahogany, parchment, brass, crimson, serif, drop cap, arch-top, vignette, leather, scholarly, tactile |
| 适用 | Knowledge management apps, deep reading tools, ritual-heavy personal brands, lore-heavy RPG/roleplay apps, culture-specific community platforms |
| 不适用 | Hyper-modern tech dashboards, neon/glassmorphism, playful Gen Z branding |
| 父风格 | editorial-grid-magazine |

## 配色

主色：Mahogany #1C1714, Oak #251E19

辅色：Parchment #E8DFD4, Worn Leather #3D332B, Faded Ink #9C8B7A, Brass #C9A962, Library Crimson #8B2635

可直接取用的色值：`#1C1714` `#251E19` `#E8DFD4` `#3D332B` `#9C8B7A` `#C9A962` `#8B2635` `#4A3F35`

## 设计令牌

```css
:root {
  --bg: #1C1714;
  --bg-alt: #251E19;
  --fg: #E8DFD4;
  --muted: #3D332B;
  --muted-fg: #9C8B7A;
  --border: #4A3F35;
  --accent-brass: #C9A962;
  --accent-crimson: #8B2635;
  --radius: 4px;
  --arch-radius: 100px;
  --shadow-card: 0 4px 6px rgba(0,0,0,0.4);
  --font-heading: Cormorant Garamond;
  --font-body: Crimson Pro;
  --font-label: Cinzel;
}
```

## 效果与动效

Deep mahogany backgrounds, oak surface cards, brass accented CTAs, arch-top hero/imagery, heavy vignette overlays, sepia-tinted images, drop caps with brass Cinzel, Roman numeral volume headings, slow timing-based animations (Easing.out poly(4)), zero neon or modern tech cues

## 实现清单

- Mahogany/oak/parchment palette applied
- Brass used on all tappable items
- Arch-top imagery used in hero/cards
- Drop caps & Roman numerals used
- Vignette overlay present
- No sans-serif body fonts
- No neon/bright modern colors
- Animations use non-spring timing
- Inputs use worn-leather style
- Wax seal badges implemented

## CSS 关键字

```text
backgroundColor: '#1C1714', altSurface: '#251E19', textColor: '#E8DFD4', mutedBg: '#3D332B', borderColor: '#4A3F35', brass: '#C9A962', crimson: '#8B2635', borderRadius: 4 (default), archTopRadius: 100 for hero, shadowOpacity:0.4 shadowRadius:6 elevation:8 for cards, textShadow on headings, vignette overlay via LinearGradient
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ◐ Medium |
| 框架兼容 | react-native\|expo |
| 首选模式 | dark |
| RTL 支持 | partial |

## 提示词素材

Design a Academia (Scholarly Mobile) mobile interface using academia, library, mahogany, parchment, brass, crimson, serif, drop cap. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
