# AI-Native UI · 视觉令牌

## 色值

`#6366F1` `#10B981` `#F5F5F5` `#E0E7FF` `#F9FAFB`

## 色板

主色：Neutral + single accent, #6366F1 (AI Purple), #10B981 (Success), #F5F5F5 (Background)

辅色：Status indicators, streaming highlights, context card colors, subtle accent variations

## 设计变量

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

## 材质与动效

Typing indicators (3-dot pulse), streaming text animations, pulse animations, context cards, smooth reveals

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 首选模式 | auto |
| RTL 级别 | partial |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|react |
