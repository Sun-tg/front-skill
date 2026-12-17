---
name: 18-zero-interface
description: "零界面（Zero Interface）。界面退场、内容浮现、几乎不画边界。适用于 Voice assistants, AI platforms, future-forward UX, smart home, contextual computing, ambient experiences；不用于 Complex workflows, data-entry heavy, traditional systems, legacy support, explicit control。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Zero Interface · 零界面

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s AI-Era |
| 复杂度 | Low |
| 关键词 | Minimal visible UI, voice-first, gesture-based, AI-driven, invisible controls, predictive, context-aware, ambient |
| 适用 | Voice assistants, AI platforms, future-forward UX, smart home, contextual computing, ambient experiences |
| 不适用 | Complex workflows, data-entry heavy, traditional systems, legacy support, explicit control |

## 配色

主色：Neutral backgrounds: Soft white #FAFAFA, light grey #F0F0F0, warm off-white #F5F1E8

辅色：Subtle feedback: light green, light red, minimal UI elements, soft accents

可直接取用的色值：`#FAFAFA` `#F0F0F0` `#F5F1E8`

## 设计令牌

```css
:root {
  --voice-ui: enabled;
  --gesture-detection: active;
  --ai-predictions: smart;
  --progressive-disclosure: true;
  --visible-ui: minimal;
  --context-aware: true;
}
```

## 效果与动效

Voice recognition UI, gesture detection, AI predictions (smooth reveal), progressive disclosure, smart suggestions

## 实现清单

- Voice commands responsive
- Gesture detection active
- AI predictions hidden/revealed
- Progressive disclosure working
- Minimal visible UI
- Smart suggestions contextual

## CSS 关键字

```text
voice-commands: Web Speech API, gesture-detection: touch events, AI-predictions: hidden by default (reveal on hover), progressive-disclosure: show on demand, minimal UI visible
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|custom |
| 首选模式 | auto |
| RTL 支持 | caveats |

## 提示词素材

Create a voice-first, gesture-based, AI-driven interface with minimal visible UI, progressive disclosure, voice recognition UI, gesture detection, AI predictions, smart suggestions, context-aware actions. Hide controls until needed.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
