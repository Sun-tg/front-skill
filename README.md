# 前端设计 Skill

89 种设计风格的展示页、原始规范数据，以及可直接用于 Claude Code 的新拟态 Skill 包。

## 结构

```text
前端设计skill/
├── 展示入口.html                 # 展示页入口，分类筛选、搜索、详情与并排对比
├── assets/
│   ├── index.css                # 入口页样式
│   ├── index.js                 # 入口页交互与缩略图自适应缩放
│   ├── data.js                  # 89 种风格的索引数据
│   └── base.css                 # 子页面共享布局骨架与响应式断点
├── styles/                      # 89 个子页面，每个目录含 index.html 与 style.css
├── skill_assets/                # 89 种风格的原始规范，每个目录含 SKILL.md、references/、data/style.csv
├── tools/
│   └── audit.html               # 多视口页面检查器
├── .claude/
│   └── skills/
│       └── 02-neumorphism/      # Claude Code 新拟态 Skill：SKILL.md、references/、assets/
├── ui-ux-pro-max-skill-main/    # 参考技能源码（CLI、数据、模板与文档）
├── .workbuddy/                  # 项目记录与工作日志
└── .gitignore                   # 忽略系统文件与日志
```

## 环境要求

- git 2.30 及以上
- Python 3.8 及以上，仅用于本地静态预览
- 现代浏览器（Chrome、Safari、Edge）

项目无构建步骤，无第三方依赖，无需安装 Node 包。

## 安装

仓库已在本地初始化，进入目录并确认版本库可用：

```bash
cd /Users/joe/Desktop/2_github_pro/前端设计skill
git rev-parse --is-inside-work-tree
git log -1 --oneline
```

配置远端仓库：

```bash
git remote add origin <远程仓库地址>
git push -u origin main
```

## 启动

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

浏览器打开：

```bash
open "http://127.0.0.1:8080/%E5%B1%95%E7%A4%BA%E5%85%A5%E5%8F%A3.html"
```

检查器地址：`http://127.0.0.1:8080/tools/audit.html`。

新拟态 Skill 位于 `.claude/skills/02-neumorphism/`，在 Claude Code 中打开本目录即可通过 `/02-neumorphism` 调用。

## 配置项

| 名称 | 必填 | 默认值 | 说明 |
|---|---|---|---|
| 本地预览端口 | 否 | `8080` | `python3 -m http.server` 的监听端口 |
| 资源版本参数 `v` | 否 | `7` | HTML 中 `index.css`、`index.js`、`data.js`、`base.css`、`style.css` 的查询参数，样式或脚本更新后递增 |
| Git 提交身份 | 否 | 全局 `git config user.name` / `user.email` | 提交作者信息 |
| Git 默认分支 | 否 | `main` | 仓库初始分支 |

## 常见 Git 操作

```bash
git status
git add .
git commit -m "提交说明"
git log --oneline -5
```
