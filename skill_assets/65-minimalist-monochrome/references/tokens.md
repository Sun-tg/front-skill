# Minimalist Monochrome · 视觉令牌

## 色值

`#000000` `#FFFFFF` `#F5F5F5` `#525252` `#E5E5E5`

## 色板

主色：Pure Black #000000, Pure White #FFFFFF

辅色：Muted #F5F5F5, Dark Gray #525252, Border Light #E5E5E5

## 设计变量

```css
:root {
  --color-bg: #FFFFFF;
  --color-fg: #000000;
  --color-muted: #F5F5F5;
  --color-muted-fg: #525252;
  --color-border: #000000;
  --color-border-light: #E5E5E5;
  --radius: 0px;
  --shadow: none;
  --border-hairline: 1px solid #E5E5E5;
  --border-thin: 1px solid #000000;
  --border-thick: 2px solid #000000;
  --border-heavy: 4px solid #000000;
  --font-display: Playfair Display;
  --font-body: Source Serif 4;
  --font-mono: JetBrains Mono;
}
```

## 材质与动效

Instant inversion active state (tap → bg-black text-white, zero transition-none), no shadows (strictly 2D), full-bleed horizontal rules (4px black section dividers), subtle paper noise texture (opacity: 0.03), slide-in page transitions with hard edge

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 首选模式 | auto |
| RTL 级别 | full |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ◐ Medium |
| 框架兼容 | react-native\|expo\|swiftui\|tailwind |
