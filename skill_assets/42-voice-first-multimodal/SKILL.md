---
name: 42-voice-first-multimodal
description: "语音优先多模态（Voice-First Multimodal）。大圆形入口、声波节奏、柔和中性底。适用于 Voice assistants, accessibility apps, hands-free tools, smart home, automotive UI, cooking apps；不用于 Visual-heavy content, data entry, complex forms, noisy environments。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Voice-First Multimodal · 语音优先多模态

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2025+ Voice Era |
| 复杂度 | Medium |
| 关键词 | Voice UI, multimodal, audio feedback, conversational, hands-free, ambient, contextual, speech recognition |
| 适用 | Voice assistants, accessibility apps, hands-free tools, smart home, automotive UI, cooking apps |
| 不适用 | Visual-heavy content, data entry, complex forms, noisy environments |

## 配色

主色：Calm neutrals: Soft White #FAFAFA, Muted Blue #6B8FAF, Gentle Purple #9B8FBB

辅色：Audio waveform colors, status indicators (listening/processing/speaking), success/error tones

可直接取用的色值：`#FAFAFA` `#6B8FAF` `#9B8FBB` `#22C55E`

## 设计令牌

```css
:root {
  --listening-color: #6B8FAF;
  --speaking-color: #22C55E;
  --waveform-height: 60px;
  --pulse-duration: 1.5s;
  --indicator-size: 24px;
  --voice-accent: #9B8FBB;
}
```

## 效果与动效

Voice waveform visualization, listening pulse, processing spinner, speak animation, smooth transitions

## 实现清单

- Voice recognition works
- Visual feedback clear
- Listening state obvious
- Speaking animation smooth
- Fallback UI provided
- Accessibility excellent

## CSS 关键字

```text
Web Speech API integration, canvas for waveform, animation: pulse for listening, status indicators (color change), audio visualization (Web Audio API), minimal chrome, large touch targets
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
| 框架兼容 | web-speech-api\|react |
| 首选模式 | auto |
| RTL 支持 | partial |

## 提示词素材

Design a voice-first multimodal interface. Use: voice waveform visualization, listening state indicator, speaking animation, minimal visible UI, audio feedback cues, hands-free optimized, conversational flow, ambient design.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
