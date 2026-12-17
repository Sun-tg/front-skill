# Neumorphism · 视觉令牌

## 色值

`#C8E0F4` `#F5E0E8` `#E8E8E8` `#F5F5F5` `#E6EBF2` `#2C3440` `#5C6775` `#2A62D6` `#6D4FD6`

## 色板

主色：Light pastels: Soft Blue #C8E0F4, Soft Pink #F5E0E8, Soft Grey #E8E8E8

辅色：Tints/shades (±30%), gradient subtlety, color harmony

## 设计变量

```css
:root {
  --bg: #E6EBF2;
  --surface: #E6EBF2;
  --text: #2C3440;
  --muted: #5C6775;
  --line: #D5DCE5;
  --accent: #2A62D6;
  --accent2: #6D4FD6;
  --onaccent: #FFFFFF;
  --radius: 16px;
  --sh-dark: #C3CBD6;
  --sh-light: #FFFFFF;
  --shadow: 9px 9px 22px var(--sh-dark), -9px -9px 22px var(--sh-light);
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #262A31;
    --surface: #262A31;
    --text: #E8ECF2;
    --muted: #A9B3C2;
    --line: #3A4049;
    --accent: #8FB4FF;
    --accent2: #B7A2FF;
    --onaccent: #10141A;
    --sh-dark: #1A1D22;
    --sh-light: #343B45;
  }
}
```

对比度（正文与次级文字对基底）：`#2C3440`/`#E6EBF2` 10.48:1；`#5C6775`/`#E6EBF2` 4.8:1；`#2A62D6`/`#E6EBF2` 4.59:1；`#FFFFFF`/`#2A62D6` 5.5:1；`#6D4FD6`/`#E6EBF2` 4.69:1。深色：`#E8ECF2`/`#262A31` 12.15:1；`#A9B3C2`/`#262A31` 6.8:1；`#8FB4FF`/`#262A31` 6.96:1。

## 材质与动效

Soft box-shadow (multiple: -5px -5px 15px, 5px 5px 15px), smooth press (150ms), inner subtle shadow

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
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ◐ Medium |
| 框架兼容 | tailwind\|css-in-js |
