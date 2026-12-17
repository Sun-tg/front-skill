---
name: 66-modern-dark-cinema-mobile
description: "现代暗色（电影感移动）（Modern Dark (Cinema Mobile)）。深黑底、靛蓝辉光与弹性动效。适用于 Developer tools, pro productivity apps, fintech/trading dashboards, media/streaming platforms, AI tool interfaces, high-end gaming companion apps；不用于 Consumer apps needing warmth, children's apps, health/medical contexts where dark feels harsh, high-accessibility contexts needing maximum contrast。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Modern Dark (Cinema Mobile) · 现代暗色（电影感移动）

## 定位

| 项 | 值 |
|---|---|
| 类型 | Mobile |
| 状态 | supplemental |
| 起源 | 2020s Cinematic Mobile |
| 复杂度 | High |
| 关键词 | dark mode, cinematic, ambient light, glassmorphism, deep black, indigo, glow, blur, atmospheric, reanimated, haptic, premium, layered, frosted glass, linear gradient |
| 适用 | Developer tools, pro productivity apps, fintech/trading dashboards, media/streaming platforms, AI tool interfaces, high-end gaming companion apps |
| 不适用 | Consumer apps needing warmth, children's apps, health/medical contexts where dark feels harsh, high-accessibility contexts needing maximum contrast |
| 父风格 | dark-mode-oled |

## 配色

主色：Deep #020203, Base #050506, Elevated #0a0a0c, Accent #5E6AD2

辅色：Foreground #EDEDEF, Muted #8A8F98, Accent Glow rgba(94 106 210/0.2), Border rgba(255 255 255/0.08), Surface rgba(255 255 255/0.05)

可直接取用的色值：`#020203` `#050506` `#0A0A0C` `#5E6AD2` `#EDEDEF` `#8A8F98` `#000000` `#0A0A0F`

## 设计令牌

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

## 效果与动效

Expo.out Bezier(0.16,1,0.3,1) easing; spring modals (damping:20 stiffness:90); haptic-linked press (Impact Light/Medium); animated ambient light blobs (Reanimated translateX/Y slow oscillation); BlurView glassmorphism headers/nav (intensity 20); scale press 0.97 → 1.0; avoid pure #000000 (OLED smear)

## 实现清单

- No pure #000000 backgrounds
- LinearGradient base screen
- Animated ambient blobs (Reanimated
- native driver)
- BlurView on tab bar and headers
- borderRadius 16 on all cards
- Haptic feedback on every Pressable
- Bezier(0.16
- 1
- 0.3
- 1) easing used
- Accent glow behind primary button
- No solid grey borders (rgba only)
- Bottom sheets replace all modals

## CSS 关键字

```text
borderRadius: 16 (cards/buttons), background: LinearGradient #0a0a0f→#020203, border: StyleSheet.hairlineWidth rgba(255,255,255,0.08), BlurView intensity={20} tint='dark', useAnimatedStyle + withRepeat (blob oscillation), Easing.bezier(0.16,1,0.3,1), withSpring damping:20 stiffness:90, Haptics.impactAsync(ImpactFeedbackStyle.Light), scale: 0.97 press
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ◐ Medium |
| 框架兼容 | react-native\|expo\|react-native-skia\|swiftui |
| 首选模式 | dark |
| RTL 支持 | partial |

## 提示词素材

Design a Modern Dark (Cinema Mobile) mobile interface using dark mode, cinematic, ambient light, glassmorphism, deep black, indigo, glow, blur. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
