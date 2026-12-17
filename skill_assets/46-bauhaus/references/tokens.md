# Bauhaus (包豪斯) · 视觉令牌

## 色值

`#D02020` `#1040C0` `#F0C020` `#F0F0F0` `#121212` `#E0E0E0`

## 色板

主色：Primary Red #D02020, Primary Blue #1040C0, Primary Yellow #F0C020

辅色：Background #F0F0F0 (Off-white), Foreground #121212 (Stark Black), Muted #E0E0E0

## 设计变量

```css
:root {
  --color-red: #D02020;
  --color-blue: #1040C0;
  --color-yellow: #F0C020;
  --color-bg: #F0F0F0;
  --color-fg: #121212;
  --border-width: 2px;
  --shadow-hard: 4px 4px 0px 0px #121212;
  --radius-block: 0px;
  --radius-pill: 9999px;
  --font-display: Outfit;
  --font-weight-hero: 900;
}
```

## 材质与动效

Hard offset shadows (4px 4px 0px black), mechanical press active:translate, no smooth hover — instant 0ms transitions, dot grid pattern on sections, slide-over transitions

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
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ◐ Medium |
| 框架兼容 | react-native\|expo\|swiftui\|flutter\|tailwind |
