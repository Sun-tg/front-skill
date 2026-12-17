# Academia (Scholarly Mobile) · 视觉令牌

## 色值

`#1C1714` `#251E19` `#E8DFD4` `#3D332B` `#9C8B7A` `#C9A962` `#8B2635` `#4A3F35`

## 色板

主色：Mahogany #1C1714, Oak #251E19

辅色：Parchment #E8DFD4, Worn Leather #3D332B, Faded Ink #9C8B7A, Brass #C9A962, Library Crimson #8B2635

## 设计变量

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

## 材质与动效

Deep mahogany backgrounds, oak surface cards, brass accented CTAs, arch-top hero/imagery, heavy vignette overlays, sepia-tinted images, drop caps with brass Cinzel, Roman numeral volume headings, slow timing-based animations (Easing.out poly(4)), zero neon or modern tech cues

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 首选模式 | dark |
| RTL 级别 | partial |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ◐ Medium |
| 框架兼容 | react-native\|expo |
