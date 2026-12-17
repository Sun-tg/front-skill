---
name: 07-dark-mode-oled
description: "OLED 纯黑（Dark Mode (OLED)）。纯黑省电底、单点荧光强调、极细分割线。适用于 Night-mode apps, coding platforms, entertainment, eye-strain prevention, OLED devices, low-light；不用于 Print-first content, high-brightness outdoor, color-accuracy-critical。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Dark Mode (OLED) · OLED 纯黑

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s Modern |
| 复杂度 | Low |
| 关键词 | Dark theme, low light, high contrast, deep black, midnight blue, eye-friendly, OLED, night mode, power efficient |
| 适用 | Night-mode apps, coding platforms, entertainment, eye-strain prevention, OLED devices, low-light |
| 不适用 | Print-first content, high-brightness outdoor, color-accuracy-critical |
| 别名 | Dark Mode |

## 配色

主色：Deep Black #000000, Dark Grey #121212, Midnight Blue #0A0E27

辅色：Vibrant accents: Neon Green #39FF14, Electric Blue #0080FF, Gold #FFD700, Plasma Purple #BF00FF

可直接取用的色值：`#000000` `#121212` `#0A0E27` `#39FF14` `#0080FF` `#FFD700` `#BF00FF` `#FFFFFF` `#E0E0E0`

## 设计令牌

```css
:root {
  --bg-black: #000000;
  --bg-dark-grey: #121212;
  --text-primary: #FFFFFF;
  --accent-neon: neon colors;
  --glow-effect: minimal;
  --oled-optimized: true;
}
```

## 效果与动效

Minimal glow (text-shadow: 0 0 10px), dark-to-light transitions, low white emission, high readability, visible focus

## 实现清单

- Deep black #000000 or #121212
- Vibrant neon accents used
- Text contrast 7:1+
- Minimal glow effects
- OLED power optimization
- No white (#FFFFFF) background

## CSS 关键字

```text
background: #000000 or #121212, color: #FFFFFF or #E0E0E0, text-shadow: 0 0 10px neon-color (sparingly), filter: brightness(0.8) if needed, color-scheme: dark
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | not-recommended |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ◐ Low |
| 框架兼容 | tailwind\|mui\|chakra |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Create an OLED-optimized dark interface with deep black (#000000), dark grey (#121212), midnight blue accents. Use minimal glow effects, vibrant neon accents (green, blue, gold, purple), high contrast text. Optimize for eye comfort and OLED power saving.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
