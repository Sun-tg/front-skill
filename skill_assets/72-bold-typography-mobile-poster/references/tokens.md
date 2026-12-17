# Bold Typography (Mobile Poster) · 视觉令牌

## 色值

`#0A0A0A` `#FAFAFA` `#1A1A1A` `#737373` `#FF3D00` `#262626`

## 色板

主色：Near Black #0A0A0A, Warm White #FAFAFA

辅色：Muted #1A1A1A, Secondary Text #737373, Accent Vermillion #FF3D00, Border #262626

## 设计变量

```css
:root {
  --bg: #0A0A0A;
  --fg: #FAFAFA;
  --muted: #1A1A1A;
  --muted-fg: #737373;
  --accent: #FF3D00;
  --accent-fg: #0A0A0A;
  --border: #262626;
  --font-primary: Inter Tight;
  --font-display: Playfair Display Italic;
  --font-mono: JetBrains Mono;
}
```

## 材质与动效

Hero headlines 48–72px (5:1 vs body size), tight tracking (-1.5px), edge-to-edge type, massive vertical spacing (60px+), underline CTAs (2–3px accent line), instant 200ms transitions (no bounce), strictly 0px radius containers, color shifts for active state instead of elevation

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 首选模式 | dark |
| RTL 级别 | full |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | react-native\|expo |
