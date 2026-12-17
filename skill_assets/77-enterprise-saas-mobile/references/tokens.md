# Enterprise SaaS (Mobile) · 视觉令牌

## 色值

`#4F46E5` `#7C3AED` `#F8FAFC` `#FFFFFF` `#0F172A` `#64748B` `#10B981` `#E2E8F0`

## 色板

主色：Indigo #4F46E5, Violet #7C3AED

辅色：Slate 50 #F8FAFC, White #FFFFFF, Slate 900 #0F172A, Slate 500 #64748B, Emerald #10B981, Slate 200 #E2E8F0

## 设计变量

```css
:root {
  --bg: #F8FAFC;
  --surface: #FFFFFF;
  --text: #0F172A;
  --muted: #64748B;
  --primary: #4F46E5;
  --secondary: #7C3AED;
  --success: #10B981;
  --border: #E2E8F0;
  --radius-card: 16px;
  --radius-pill: 999px;
  --radius-input: 8px;
  --shadow-card: rgba(79,70,229,0.08);
  --font: Plus Jakarta Sans;
}
```

## 材质与动效

Indigo→Violet gradient primary CTAs + active tab highlights, colored card shadows rgba(79,70,229,0.08), pill buttons or 12pt radius, full-width CTA at screen bottom, spring press scale 0.97, floating label inputs with animated focus border, skeletal loading pulses (Indigo/Slate tint), Bottom Sheets with drag dismiss, swipe-to-action list cards, scroll-linked title collapse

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
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | react-native\|react-native-reanimated\|nativewind |
