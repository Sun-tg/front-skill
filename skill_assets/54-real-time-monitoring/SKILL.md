---
name: 54-real-time-monitoring
description: "实时监控（Real-Time Monitoring）。状态脉冲、告警闪烁与流式数据。适用于 System monitoring dashboards, DevOps dashboards, real-time analytics, stock market dashboards, live event tracking；不用于 Historical analysis, long-term trend reports, archived data dashboards。提供配色令牌、字体与动效参数、实现清单、CSS 关键字与模式约束。"
---

# Real-Time Monitoring · 实时监控

## 定位

| 项 | 值 |
|---|---|
| 类型 | BI/Analytics |
| 状态 | supplemental |
| 起源 | 2020s Modern |
| 复杂度 | Medium |
| 关键词 | Live data updates, status indicators, alert notifications, streaming data visualization, active monitoring, streaming charts |
| 适用 | System monitoring dashboards, DevOps dashboards, real-time analytics, stock market dashboards, live event tracking |
| 不适用 | Historical analysis, long-term trend reports, archived data dashboards |
| 别名 | Real-Time\|Real-Time Monitor |
| 父风格 | data-dense-dashboard |

## 配色

主色：Alert colors: critical (red #FF0000), warning (orange #FFA500), normal (green #22C55E), updating (blue animation)

辅色：Status indicator colors, chart line colors varying by metric, streaming data highlight colors

可直接取用的色值：`#FF0000` `#FFA500` `#22C55E` `#DC2626`

## 设计令牌

```css
:root {
  --pulse-animation: pulse 2s infinite;
  --alert-z-index: 1000;
  --live-indicator: #22C55E;
  --critical-color: #DC2626;
  --update-interval: 5s;
  --toast-duration: 5s;
}
```

## 效果与动效

Real-time chart animations, alert pulse/glow, status indicator blink animation, smooth data stream updates, loading effect

## 实现清单

- Live updates working
- Alert sounds optional
- Connection status shown
- Auto-refresh indicated
- Critical alerts prominent
- Offline fallback

## CSS 关键字

```text
animation: pulse for live, WebSocket for streaming, position: fixed for alerts, status-dot with animation, chart real-time updates, notification toast, connection indicator
```

## 模式与约束

| 项 | 值 |
|---|---|
| 浅色模式 | supported |
| 深色模式 | supported |
| 性能 | cost:low\|drivers:none |
| 无障碍 | risk:low\|requires:contrast-text-4.5,keyboard,visible-focus,reduced-motion |
| 移动端 | conditional |
| 转化导向 | ✗ Not applicable |
| 框架兼容 | recharts\|chartjs\|d3 |
| 首选模式 | auto |
| RTL 支持 | partial |

## 提示词素材

Design a real-time monitoring dashboard. Use: live status indicators (pulsing), streaming charts, alert notifications, connection status, auto-refresh indicators, critical alerts prominent, system health overview.

## 文件

| 文件 | 内容 | 读取时机 |
|---|---|---|
| `data/style.csv` | 该风格的 30 个原始字段 | 需要核对完整字段时 |
| `references/tokens.md` | 色值、设计变量、模式支持与运行约束 | 落地配色与令牌前 |
| `references/implementation.md` | 适用与禁用场景、实现清单、CSS 关键字 | 编写组件前 |
