# Micro-interactions · 视觉令牌

## 色值

`#22C55E` `#EF4444` `#F59E0B`

## 色板

主色：Subtle color shifts (10-20%), feedback: Green #22C55E, Red #EF4444, Amber #F59E0B

辅色：Accent feedback, neutral supporting, clear action indicators

## 设计变量

```css
:root {
  --micro-animation-duration: 50-100ms;
  --gesture-responsive: true;
  --haptic-feedback: true;
  --loading-animation: smooth;
  --state-feedback: success+error;
}
```

## 材质与动效

Small hover (50-100ms), loading spinners, success/error state anim, gesture-triggered (swipe/pinch), haptic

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
| 框架兼容 | framer-motion\|react-spring |
