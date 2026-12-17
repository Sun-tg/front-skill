# Flat Design Mobile (Touch-First) · 视觉令牌

## 色值

`#3B82F6` `#10B981` `#FFFFFF` `#F3F4F6` `#111827` `#F59E0B` `#E5E7EB`

## 色板

主色：Blue #3B82F6, Emerald #10B981

辅色：Background #FFFFFF, Surface #F3F4F6, Text #111827, Amber #F59E0B, Border #E5E7EB

## 设计变量

```css
:root {
  --bg: #FFFFFF;
  --surface: #F3F4F6;
  --fg: #111827;
  --primary: #3B82F6;
  --secondary: #10B981;
  --accent: #F59E0B;
  --border: #E5E7EB;
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-pill: 999px;
  --shadow: none;
  --elevation: 0;
  --touch-target: 48px;
  --spacing: 4 8 16 24 32 48;
}
```

## 材质与动效

Immediate press feedback (scale 0.97, no delay), color section blocking (full-width contrasting View), zero elevation/shadow, solid icon containers (colored squares/circles), geometric low-opacity shape overlays, bottom tabs solid fill (no floating)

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
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | react-native\|expo\|nativewind\|flutter\|swiftui |
