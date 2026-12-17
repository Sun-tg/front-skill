---
name: 87-trust-and-authority
description: "已废弃，替代项：trust-authority-conversion。信任与权威（Trust & Authority）。认证徽章、盾形图标与指标卡。适用于 Healthcare/medical landing pages, financial services, enterprise software, premium/luxury products, legal services；不用于 Casual products, entertainment, viral/social-first products。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Trust & Authority · 信任与权威

## 定位

| 项 | 值 |
|---|---|
| 类型 | Landing Page |
| 状态 | deprecated |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Certificates/badges displayed, expert credentials, case studies with metrics, before/after comparisons, industry recognition, security badges |
| 适用 | Healthcare/medical landing pages, financial services, enterprise software, premium/luxury products, legal services |
| 不适用 | Casual products, entertainment, viral/social-first products |

## 配色

主色：Professional colors (blue/grey), trust colors, certification badge colors (gold/silver accents)

辅色：Certificate highlight colors, metric showcase colors, comparison highlight (success green)

可直接取用的色值：`#1E40AF` `#059669` `#F59E0B`

## 设计令牌

```css
:root {
  --badge-height: 48px;
  --trust-color: #1E40AF;
  --security-green: #059669;
  --card-shadow: 0 4px 6px rgba(0,0,0,0.1);
  --metric-highlight: #F59E0B;
}
```

## 效果与动效

Badge hover effects, metric pulse animations, certificate carousel, smooth stat reveal

## 实现清单

- Security badges visible
- Certifications verified
- Metrics with sources
- Professional imagery
- Guarantee clearly stated
- Contact info accessible

## CSS 关键字

```text
badge grid layout, shield icons, lock icons for security, certificate styling, metric cards with icons, professional color scheme (blue/grey), subtle shadows for depth
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | native |
| 转化导向 | ✓ High |
| 框架兼容 | tailwind\|bootstrap |
| 首选模式 | auto |
| RTL 支持 | full |

## 提示词素材

Design a trust-focused landing page. Use: certification badges, security indicators, expert credentials, industry awards, case study metrics, compliance logos (GDPR, SOC2), guarantee badges, professional photography.

## 替代关系

| 项 | 值 |
|---|---|
| 替代域 | landing |
| 替代标识 | trust-authority-conversion |

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
