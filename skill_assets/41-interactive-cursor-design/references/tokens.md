# Interactive Cursor Design · 视觉令牌

## 色板

主色：Brand-dependent, cursor accent color, high contrast for visibility

辅色：Trail colors, hover state colors, magnetic zone indicators, feedback colors

## 设计变量

```css
:root {
  --cursor-size: 20px;
  --cursor-hover-scale: 1.5;
  --magnetic-distance: 100px;
  --trail-length: 10;
  --trail-fade: 0.1;
  --blend-mode: difference;
}
```

## 材质与动效

Cursor scale on hover, magnetic pull to elements, cursor morphing, trail effects, blend mode cursors, click feedback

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
| 无障碍 | risk:high\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | not-recommended |
| 转化导向 | ✓ High |
| 框架兼容 | gsap\|framer-motion\|custom |
