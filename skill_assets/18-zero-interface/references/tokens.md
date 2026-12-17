# Zero Interface · 视觉令牌

## 色值

`#FAFAFA` `#F0F0F0` `#F5F1E8`

## 色板

主色：Neutral backgrounds: Soft white #FAFAFA, light grey #F0F0F0, warm off-white #F5F1E8

辅色：Subtle feedback: light green, light red, minimal UI elements, soft accents

## 设计变量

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

## 材质与动效

Voice recognition UI, gesture detection, AI predictions (smooth reveal), progressive disclosure, smart suggestions

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 首选模式 | auto |
| RTL 级别 | caveats |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|custom |
