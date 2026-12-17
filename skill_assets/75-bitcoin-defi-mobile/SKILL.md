---
name: 75-bitcoin-defi-mobile
description: "比特币 DeFi（移动）（Bitcoin DeFi (Mobile)）。橙金渐变、深空底与辉光药丸按钮。适用于 DeFi dashboards, wallets, NFT marketplaces, Web3 social, metaverse utilities, high-tech fintech brands；不用于 Playful casual apps, low-tech brands, ultra-minimal editorial apps。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Bitcoin DeFi (Mobile) · 比特币 DeFi（移动）

## 定位

| 项 | 值 |
|---|---|
| 类型 | Mobile |
| 状态 | supplemental |
| 起源 | Fintech/Web3 |
| 复杂度 | High |
| 关键词 | web3, bitcoin, defi, digital gold, fintech, wallet, orange, glassmorphism, gradient, blur, holographic, trust, precision |
| 适用 | DeFi dashboards, wallets, NFT marketplaces, Web3 social, metaverse utilities, high-tech fintech brands |
| 不适用 | Playful casual apps, low-tech brands, ultra-minimal editorial apps |
| 父风格 | dark-mode-oled |

## 配色

主色：Bitcoin Orange #F7931A, Burnt Orange #EA580C, Digital Gold #FFD600

辅色：Void #030304, Dark Matter #0F1115, Pure Light #FFFFFF, Stardust #94A3B8, Border Dim rgba(30,41,59,0.2)

可直接取用的色值：`#F7931A` `#EA580C` `#FFD600` `#030304` `#0F1115` `#FFFFFF` `#94A3B8`

## 设计令牌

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

## 效果与动效

Deep void + dark matter surfaces, Bitcoin orange/gold gradients for CTAs, pill buttons with glowing shadows, glassmorphic BlurView nav, monospace data rows, gradient text balances + masked orange-gold, pulsing status indicators and vertical ledger timelines, ultra-thin borders, high-precision typography

## 实现清单

- Void/dark-matter palette applied
- Bitcoin orange/gold gradient buttons
- BlurView nav implemented
- Monospace for numeric data
- Hairline borders on blocks
- Gradient text on balances
- Pulsing network status indicators
- Ledger vertical timeline
- Haptics on money actions
- SafeArea + FlashList for heavy lists

## CSS 关键字

```text
backgroundColor: '#030304', cardBg: '#0F1115', textColor: '#FFFFFF', mutedText: '#94A3B8', borderColor: 'rgba(30,41,59,0.2)', accentBitcoin: '#F7931A', accentBurnt: '#EA580C', accentGold: '#FFD600', borderRadius: 24 for cards, radiusPill: 999 for buttons, BlurView intensity 20, LinearGradient on CTAs, shadowColor '#F7931A' shadowRadius up to 10, JetBrains Mono for numeric text
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | not-recommended |
| 深色模式 | supported |
| 性能 | cost:moderate\|drivers:animation,blur |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | react-native\|expo\|react-native-reanimated |
| 首选模式 | dark |
| RTL 支持 | partial |

## 提示词素材

Design a Bitcoin DeFi (Mobile) mobile interface using web3, bitcoin, defi, digital gold, fintech, wallet, orange, glassmorphism. Prioritize clear hierarchy, safe areas, touch targets, visible focus, and reduced-motion alternatives.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
