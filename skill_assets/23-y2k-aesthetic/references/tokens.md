# Y2K Aesthetic · 视觉令牌

## 色值

`#FF69B4` `#00FFFF` `#C0C0C0` `#9400D3`

## 色板

主色：#FF69B4 (Hot Pink), #00FFFF (Cyan), #C0C0C0 (Silver), #9400D3 (Purple)

辅色：Metallic gradients, glossy overlays, iridescent effects, chrome textures

## 设计变量

```css
:root {
  --neon-pink: #FF69B4;
  --neon-cyan: #00FFFF;
  --chrome-silver: #C0C0C0;
  --glossy-gradient: linear-gradient(180deg, white 0%, transparent 50%);
  --glow-blur: 10px;
}
```

## 材质与动效

linear-gradient metallic, glossy buttons, 3D chrome effects, glow animations, bubble shapes

## 模式支持

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | conditional |
| 首选模式 | auto |
| RTL 级别 | full |

## 运行约束

| 项 | 值 |
|---|---|
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|css-in-js |
