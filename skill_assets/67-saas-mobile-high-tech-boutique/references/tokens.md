# SaaS Mobile (High-Tech Boutique) · 视觉令牌

## 色值

`#0052FF` `#4D7CFF` `#FAFAFA` `#0F172A` `#F1F5F9` `#FFFFFF` `#E2E8F0`

## 色板

主色：Electric Blue #0052FF, Gradient End #4D7CFF

辅色：Background #FAFAFA, Foreground #0F172A, Muted #F1F5F9, Card #FFFFFF, Border #E2E8F0

## 设计变量

```css
:root {
  --bg: #FAFAFA;
  --fg: #0F172A;
  --muted: #F1F5F9;
  --accent: #0052FF;
  --accent-sec: #4D7CFF;
  --card: #FFFFFF;
  --border: #E2E8F0;
  --radius: 16px;
  --shadow: shadowOpacity 0.1 shadowRadius 10;
  --spring: mass 1 damping 15 stiffness 120;
  --font-display: Calistoga;
  --font-body: Inter;
  --font-mono: JetBrains Mono;
}
```

## 材质与动效

Spring animations (mass:1 damping:15 stiffness:120); gradient buttons (0052FF→4D7CFF); scale press 0.96→1.0 with haptics; floating FAB with gentle bobbing (Reanimated); glassmorphism BlurView navigation bars; staggered fade-in entrance (Y:20→0 + opacity:0→1); pulsing status dot on section badges; layout transitions (LayoutAnimation or Reanimated entering)

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 首选模式 | auto |
| RTL 级别 | partial |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | react-native\|expo\|nativewind\|swiftui\|flutter |
