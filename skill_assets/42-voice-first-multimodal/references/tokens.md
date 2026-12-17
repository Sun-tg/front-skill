# Voice-First Multimodal · 视觉令牌

## 色值

`#FAFAFA` `#6B8FAF` `#9B8FBB` `#22C55E`

## 色板

主色：Calm neutrals: Soft White #FAFAFA, Muted Blue #6B8FAF, Gentle Purple #9B8FBB

辅色：Audio waveform colors, status indicators (listening/processing/speaking), success/error tones

## 设计变量

```css
:root {
  --listening-color: #6B8FAF;
  --speaking-color: #22C55E;
  --waveform-height: 60px;
  --pulse-duration: 1.5s;
  --indicator-size: 24px;
  --voice-accent: #9B8FBB;
}
```

## 材质与动效

Voice waveform visualization, listening pulse, processing spinner, speak animation, smooth transitions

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
| 框架兼容 | web-speech-api\|react |
