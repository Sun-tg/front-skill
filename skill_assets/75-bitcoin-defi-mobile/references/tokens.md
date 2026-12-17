# Bitcoin DeFi (Mobile) · 视觉令牌

## 色值

`#F7931A` `#EA580C` `#FFD600` `#030304` `#0F1115` `#FFFFFF` `#94A3B8`

## 色板

主色：Bitcoin Orange #F7931A, Burnt Orange #EA580C, Digital Gold #FFD600

辅色：Void #030304, Dark Matter #0F1115, Pure Light #FFFFFF, Stardust #94A3B8, Border Dim rgba(30,41,59,0.2)

## 设计变量

```css
:root {
  --bg-void: #030304;
  --bg-surface: #0F1115;
  --fg: #FFFFFF;
  --fg-muted: #94A3B8;
  --border-dim: rgba(30,41,59,0.2);
  --accent-bitcoin: #F7931A;
  --accent-burnt: #EA580C;
  --accent-gold: #FFD600;
  --radius-card: 24px;
  --radius-pill: 999px;
  --blur-intensity: 20;
  --font-heading: Space Grotesk;
  --font-body: Inter;
  --font-mono: JetBrains Mono;
}
```

## 材质与动效

Deep void + dark matter surfaces, Bitcoin orange/gold gradients for CTAs, pill buttons with glowing shadows, glassmorphic BlurView nav, monospace data rows, gradient text balances + masked orange-gold, pulsing status indicators and vertical ledger timelines, ultra-thin borders, high-precision typography

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | not-recommended |
| 深色模式 | supported |
| 首选模式 | dark |
| RTL 级别 | partial |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | react-native\|expo\|react-native-reanimated |
