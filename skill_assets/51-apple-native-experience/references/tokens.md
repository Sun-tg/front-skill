# Apple Native Experience · 视觉令牌

## 色板

主色：Adaptive system backgrounds and grouped surfaces; semantic accent, label, separator, fill, and destructive colors; avoid hard-coded appearance assumptions

辅色：Secondary and tertiary labels, grouped content surfaces, control fills, accessible accent states, light/dark semantic mapping

## 设计变量

```css
:root {
  --color-bg: semantic system background;
  --color-surface: grouped surface;
  --color-label-primary: semantic primary label;
  --color-label-secondary: semantic secondary label;
  --color-accent: platform accent;
  --color-separator: semantic separator;
  --font-body: system-ui;
  --space-unit: 4px;
  --radius-control: 10px;
  --touch-target: 44px;
  --motion-duration: 150-300ms;
  --focus-ring: 2px;
}
```

## 材质与动效

Content-first hierarchy, system typography roles, 8pt-aligned spacing, restrained borders and shadows, platform-appropriate corner radii, SF Symbols-style consistent icons, adaptive light/dark appearance, purposeful 150-300ms transitions, reduced-motion and reduced-transparency fallbacks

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
| 性能 | cost:moderate\|drivers:animation |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion,semantic-controls,44px-targets |
| 移动端 | native |
| 转化导向 | ◐ Medium |
| 框架兼容 | swiftui\|uikit\|appkit\|react-native\|custom |
