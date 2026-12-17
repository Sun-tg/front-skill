# Inclusive Design · 视觉令牌

## 色板

主色：Measured contrast pairs targeting 7:1 for normal text, avoid red-green only, symbol-based indicators, high contrast primary

辅色：Supporting patterns (stripes, dots, hatch), symbols, combinations, clear non-color indicators

## 设计变量

```css
:root {
  --contrast-ratio: 7:1;
  --font-size: 16px+;
  --keyboard-accessible: true;
  --sr-test-required: true;
  --wcag-target: enhanced;
  --color-symbols: true;
  --haptic: enabled;
}
```

## 材质与动效

Haptic feedback (vibration), voice guidance, focus indicators (4px+ ring), motion options, alt content, semantic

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
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | css |
