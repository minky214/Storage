# Storage

家庭物品收纳管理 Web App 工程初始化项目。当前提供前后端开发环境、SQLite 连接验证和健康检查；尚无业务页面或业务数据表。

## 环境要求

- Node.js `>=22.12.0`（推荐使用满足 Vite 要求的 Node.js LTS 版本）
- npm `>=10`

当前开发环境 Node.js `v26.14.0`、npm `11.21.3` 满足依赖要求。SQLite 使用 Node.js 内置 `node:sqlite`，无需单独安装数据库服务或原生驱动。

## 安装与启动

```bash
npm install
```

复制 `.env.example` 为根目录 `.env`，按需调整本地配置，然后启动前后端：

```bash
npm run dev
```

- 前端：<http://localhost:5173>
- 后端健康检查：<http://localhost:3000/api/health>

前端通过 Vite 将 `/api` 请求代理到后端。后端首次启动时会在 `data/storage.sqlite` 创建 SQLite 文件；该目录已加入 Git 忽略规则。当前不会创建任何业务表。

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 同时启动前后端开发服务 |
| `npm run typecheck` | 检查前后端 TypeScript 类型 |
| `npm run build` | 构建前端并编译后端 |
| `npm run dev --workspace frontend` | 仅启动前端 |
| `npm run dev --workspace backend` | 仅启动后端 |

## 环境变量

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `PORT` | `3000` | 后端监听端口 |
| `HOST` | `127.0.0.1` | 后端监听地址 |
| `DATABASE_PATH` | `./data/storage.sqlite` | SQLite 文件路径；相对路径以仓库根目录为基准 |
| `VITE_API_BASE_URL` | `/api` | 前端 API 前缀 |

本地环境配置写在根目录 `.env`，不要提交该文件。

## 项目目录

- `frontend/`：Vue 3 + TypeScript + Vite 前端
- `backend/`：Express + TypeScript 后端及 SQLite 连接
- `docs/`：需求、架构和开发说明
