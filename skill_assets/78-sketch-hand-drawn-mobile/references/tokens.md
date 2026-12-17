# Sketch Hand-Drawn (Mobile) · 视觉令牌

## 色值

`#FF4D4D` `#2D2D2D` `#FDFBF7` `#E5E0D8` `#2D5DA1` `#FFF9C4` `#FFFFFF`

## 色板

主色：Red Marker #FF4D4D, Pencil Black #2D2D2D

辅色：Warm Paper #FDFBF7, Old Paper #E5E0D8, Blue Ballpoint #2D5DA1, Post-it Yellow #FFF9C4

## 设计变量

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

## 材质与动效

Wobbly borderRadius (unique per corner: 15/25/20/10), borderWidth 2–3 solid/dashed, hard offset shadow via rear View (4px,4px) #2D2D2D, Kalam Bold headings, PatrickHand Regular body, slight rotation (-1deg/1deg) on cards, absolute SVG scribble overlays (arrows/tape/tacks), jiggle -2deg↔2deg on error, LayoutAnimation spring on layout changes, Haptics on press, paper texture repeating background

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 首选模式 | auto |
| RTL 级别 | full |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✗ Low-Conversion |
| 框架兼容 | react-native\|react-native-reanimated\|expo |
