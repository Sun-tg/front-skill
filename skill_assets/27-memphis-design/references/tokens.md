# Memphis Design · 视觉令牌

## 色值

`#FF71CE` `#FFCE5C` `#86CCCA` `#6A7BB4`

## 色板

主色：#FF71CE (Hot Pink), #FFCE5C (Yellow), #86CCCA (Teal), #6A7BB4 (Blue Purple)

辅色：Complementary geometric colors, pattern fills, contrasting accent shapes

## 设计变量

```css
:root {
  --memphis-pink: #FF71CE;
  --memphis-yellow: #FFCE5C;
  --memphis-teal: #86CCCA;
  --memphis-purple: #6A7BB4;
  --pattern-size: 20px;
  --shape-rotation: 15deg;
}
```

## 材质与动效

transform: rotate(), clip-path: polygon(), mix-blend-mode, repeating patterns, bold shapes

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
| 无障碍 | risk:conditional\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | adaptable |
| 转化导向 | ◐ Medium |
| 框架兼容 | tailwind\|css |
