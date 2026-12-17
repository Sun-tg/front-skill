# Material 3 Expressive (Mobile) · 视觉令牌

## 色值

`#6750A4` `#E8DEF8` `#7D5260` `#FFFBFE` `#1C1B1F` `#F3EDF7` `#79747E` `#FFFFFF` `#1D192B`

## 色板

主色：Primary Violet #6750A4, Secondary Container #E8DEF8, Tertiary #7D5260

辅色：Surface #FFFBFE, On Surface #1C1B1F, Surface Container #F3EDF7, Outline #79747E

## 设计变量

```css
:root {
  --md3-bg: #FFFBFE;
  --md3-on-surface: #1C1B1F;
  --md3-primary: #6750A4;
  --md3-on-primary: #FFFFFF;
  --md3-secondary-container: #E8DEF8;
  --md3-on-secondary-container: #1D192B;
  --md3-tertiary: #7D5260;
  --md3-surface-container: #F3EDF7;
  --md3-outline: #79747E;
  --radius-pill: 999px;
  --easing-emphasized: cubic-bezier(0.2,0,0,1);
}
```

## 材质与动效

Tonal elevation (overlay colors instead of strong shadows), pill-shaped buttons and chips (borderRadius 999), emphasized easing Easing.bezier(0.2,0,0,1), state layers (pressed overlays 10–15% opacity), Reanimated-filled label float for inputs, HapticFeedback on FAB/toggles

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
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | material-3\|jetpack-compose\|android-views\|flutter |
