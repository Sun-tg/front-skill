---
name: 32-hud-sci-fi-fui
description: "HUD 科幻界面（HUD / Sci-Fi FUI）。角标框线、等宽读数、全息青与告警红。适用于 Sci-fi games, space tech, cybersecurity, movie props, immersive dashboards；不用于 Standard corporate, reading heavy content, accessible public services。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# HUD / Sci-Fi FUI · HUD 科幻界面

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2010s Sci-Fi |
| 复杂度 | High |
| 关键词 | Futuristic, technical, wireframe, neon, data, transparency, iron man, sci-fi, interface |
| 适用 | Sci-fi games, space tech, cybersecurity, movie props, immersive dashboards |
| 不适用 | Standard corporate, reading heavy content, accessible public services |
| 别名 | HUD\|FUI\|Sci-Fi HUD\|HUD/Sci-Fi FUI\|Holographic / HUD\|Holographic/HUD |

## 配色

主色：Neon Cyan #00FFFF, Holographic Blue #0080FF, Alert Red #FF0000

辅色：Transparent Black, Grid Lines #333333

可直接取用的色值：`#00FFFF` `#0080FF` `#FF0000` `#333333`

## 设计令牌

```css
:root {
  --hud-color: #00FFFF;
  --bg-color: rgba(0,10,20,0.9);
  --line-width: 1px;
  --glow: 0 0 5px;
  --font: monospace;
}
```

## 效果与动效

Glow effects, scanning animations, ticker text, blinking markers, fine line drawing

## 实现清单

- Fine lines 1px
- Neon glow text/borders
- Monospaced font
- Dark/Transparent BG
- Decorative tech markers
- Holographic feel

## CSS 关键字

```text
border: 1px solid rgba(0,255,255,0.5), color: #00FFFF, background: transparent or rgba(0,0,0,0.8), font-family: monospace, text-shadow: 0 0 5px cyan
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ✗ Low |
| 框架兼容 | react\|canvas |
| 首选模式 | auto |
| RTL 支持 | caveats |

## 提示词素材

Design a futuristic HUD (Heads Up Display) or FUI. Use: thin lines (1px), neon cyan/blue on black, technical markers, decorative brackets, data visualization, monospaced tech fonts, glowing elements, transparency.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
