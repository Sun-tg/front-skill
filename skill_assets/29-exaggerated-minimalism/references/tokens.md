# Exaggerated Minimalism · 视觉令牌

## 色值

`#000000` `#FFFFFF`

## 色板

主色：#000000 (Black), #FFFFFF (White), single vibrant accent only

辅色：Minimal - single accent color, no secondary colors, extreme restraint

## 设计变量

```css
:root {
  --type-giant: clamp(3rem, 10vw, 12rem);
  --type-weight: 900;
  --spacing-huge: 8rem;
  --color-primary: #000000;
  --color-bg: #FFFFFF;
  --accent: single color only;
}
```

## 材质与动效

font-size: clamp(3rem 10vw 12rem), font-weight: 900, letter-spacing: -0.05em, massive whitespace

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
| 框架兼容 | tailwind\|custom |
