# Modern Dark (Cinema Mobile) · 视觉令牌

## 色值

`#020203` `#050506` `#0A0A0C` `#5E6AD2` `#EDEDEF` `#8A8F98` `#000000` `#0A0A0F`

## 色板

主色：Deep #020203, Base #050506, Elevated #0a0a0c, Accent #5E6AD2

辅色：Foreground #EDEDEF, Muted #8A8F98, Accent Glow rgba(94 106 210/0.2), Border rgba(255 255 255/0.08), Surface rgba(255 255 255/0.05)

## 设计变量

```css
:root {
  --bg-deep: #020203;
  --bg-base: #050506;
  --bg-elevated: #0a0a0c;
  --surface: rgba(255 255 255/0.05);
  --foreground: #EDEDEF;
  --foreground-muted: #8A8F98;
  --accent: #5E6AD2;
  --accent-glow: rgba(94 106 210/0.2);
  --border: rgba(255 255 255/0.08);
  --radius: 16px;
  --easing: cubic-bezier(0.16 1 0.3 1);
  --font: Inter;
}
```

## 材质与动效

Expo.out Bezier(0.16,1,0.3,1) easing; spring modals (damping:20 stiffness:90); haptic-linked press (Impact Light/Medium); animated ambient light blobs (Reanimated translateX/Y slow oscillation); BlurView glassmorphism headers/nav (intensity 20); scale press 0.97 → 1.0; avoid pure #000000 (OLED smear)

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 首选模式 | dark |
| RTL 级别 | partial |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ◐ Medium |
| 框架兼容 | react-native\|expo\|react-native-skia\|swiftui |
