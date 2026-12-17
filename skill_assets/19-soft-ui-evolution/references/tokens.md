# Soft UI Evolution · 视觉令牌

## 色值

`#87CEEB` `#FFB6C1` `#90EE90`

## 色板

主色：Improved contrast pastels: Soft Blue #87CEEB, Soft Pink #FFB6C1, Soft Green #90EE90, better hierarchy

辅色：Better combinations, accessible secondary, supporting with improved contrast, modern accents

## 设计变量

```css
:root {
  --shadow-soft: modern blend;
  --border-radius: 10px;
  --animation-duration: 200-300ms;
  --contrast-ratio: 4.5:1+;
  --color-hierarchy: improved;
  --wcag-target: project-defined;
}
```

## 材质与动效

Improved shadows (softer than flat, clearer than neumorphism), modern (200-300ms), focus visible, measured contrast targets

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
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|mui\|chakra |
