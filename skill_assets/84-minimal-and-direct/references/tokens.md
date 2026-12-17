# Minimal & Direct · 视觉令牌

## 色值

`#1A1A1A` `#FFFFFF`

## 色板

主色：Monochromatic primary, white background, single accent color for CTA, black/dark grey text

辅色：Minimal secondary colors, reserved for critical CTAs only, neutral supporting elements

## 设计变量

```css
:root {
  --content-max-width: 680px;
  --spacing-large: 4rem;
  --font-size-body: 18px;
  --line-height: 1.6;
  --color-text: #1a1a1a;
  --color-bg: #ffffff;
}
```

## 材质与动效

Very subtle hover effects, minimal animations, fast page load (no heavy animations), smooth scroll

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
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|bootstrap |
