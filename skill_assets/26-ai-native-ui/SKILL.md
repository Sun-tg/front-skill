---
name: 26-ai-native-ui
description: "AI 原生界面（AI-Native UI）。对话式入口、渐进披露、单点紫色与生成态。适用于 AI products, chatbots, voice assistants, copilots, AI-powered tools, conversational interfaces；不用于 Traditional forms, data-heavy dashboards, print-first content。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# AI-Native UI · AI 原生界面

## 定位

| 项 | 值 |
|---|---|
| 类型 | General |
| 状态 | active |
| 起源 | 2020s AI-Era |
| 复杂度 | Low |
| 关键词 | Chatbot, conversational, voice, assistant, agentic, ambient, minimal chrome, streaming text, AI interactions |
| 适用 | AI products, chatbots, voice assistants, copilots, AI-powered tools, conversational interfaces |
| 不适用 | Traditional forms, data-heavy dashboards, print-first content |

## 配色

主色：Neutral + single accent, #6366F1 (AI Purple), #10B981 (Success), #F5F5F5 (Background)

辅色：Status indicators, streaming highlights, context card colors, subtle accent variations

可直接取用的色值：`#6366F1` `#10B981` `#F5F5F5` `#E0E7FF` `#F9FAFB`

## 设计令牌

```css
:root {
  --ai-accent: #6366F1;
  --user-bubble-bg: #E0E7FF;
  --ai-bubble-bg: #F9FAFB;
  --input-height: 48px;
  --typing-dot-size: 8px;
  --message-gap: 16px;
}
```

## 效果与动效

Typing indicators (3-dot pulse), streaming text animations, pulse animations, context cards, smooth reveals

## 实现清单

- Chat layout responsive
- Typing indicator smooth
- Input always visible
- Context cards styled
- AI responses distinct
- User messages aligned right

## CSS 关键字

```text
chat bubble layout (flex-direction: column), typing animation (3 dots pulse), streaming text (overflow: hidden + animation), input: sticky bottom, context cards (border-left accent), minimal borders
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
| 框架兼容 | tailwind\|react |
| 首选模式 | auto |
| RTL 支持 | partial |

## 提示词素材

Design an AI-native interface. Use: minimal chrome, conversational layout, streaming text area, typing indicators (3-dot pulse), context cards, subtle AI accent color (#6366F1), clean input field, response bubbles.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
