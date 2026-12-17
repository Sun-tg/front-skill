# Claymorphism (Mobile) · 视觉令牌

## 色值

`#7C3AED` `#DB2777` `#F4F1FA` `#332F3A` `#10B981` `#F59E0B` `#635F69` `#A78BFA`

## 色板

主色：Vivid Violet #7C3AED, Hot Pink #DB2777

辅色：Canvas #F4F1FA, Soft Charcoal #332F3A, Emerald #10B981, Amber #F59E0B, Lavender-Gray #635F69

## 设计变量

```css
:root {
  --bg: #F4F1FA;
  --card-bg: rgba(255,255,255,0.7);
  --text: #332F3A;
  --muted: #635F69;
  --accent: #7C3AED;
  --accent2: #DB2777;
  --success: #10B981;
  --warning: #F59E0B;
  --radius-outer: 50px;
  --radius-card: 32px;
  --radius-button: 20px;
  --font-heading: Nunito Black;
  --font-body: DM Sans;
}
```

## 材质与动效

Multi-layer shadow stacks (nested View) to simulate clay depth, LinearGradient #A78BFA→#7C3AED buttons, borderRadius 40–50 outer / 32 cards / 20 buttons, Reanimated spring squish (scale 0.92 on press), BlurView glass-clay hybrid cards, floating blobs with slow ±20px drift, Haptics Light on every press

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 首选模式 | auto |
| RTL 级别 | full |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:high\|drivers:animation,large-images |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | react-native\|react-native-reanimated\|expo |
