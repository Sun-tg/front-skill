# Accessible & Ethical · 视觉令牌

## 色板

主色：Measured high-contrast pairs (4.5:1 normal-text baseline; 7:1 enhanced target), simple primary, clear secondary, high luminosity (7:1+)

辅色：Symbol-based colors (not color-only), supporting patterns, inclusive combinations

## 设计变量

```css
:root {
  --contrast-ratio: 7:1;
  --font-size-min: 16px;
  --focus-ring: 3-4px;
  --touch-target: 44x44px;
  --wcag-target: enhanced;
  --keyboard-accessible: true;
  --sr-test-required: true;
}
```

## 材质与动效

Clear focus rings (3-4px), ARIA labels, skip links, responsive design, reduced motion, 44x44px touch targets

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
