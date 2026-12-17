# Trust & Authority · 视觉令牌

## 色值

`#1E40AF` `#059669` `#F59E0B`

## 色板

主色：Professional colors (blue/grey), trust colors, certification badge colors (gold/silver accents)

辅色：Certificate highlight colors, metric showcase colors, comparison highlight (success green)

## 设计变量

```css
:root {
  --badge-height: 48px;
  --trust-color: #1E40AF;
  --security-green: #059669;
  --card-shadow: 0 4px 6px rgba(0,0,0,0.1);
  --metric-highlight: #F59E0B;
}
```

## 材质与动效

Badge hover effects, metric pulse animations, certificate carousel, smooth stat reveal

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
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|bootstrap |
