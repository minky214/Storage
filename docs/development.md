# 开发指南

## 前置条件

- Node.js `>=22.12.0`
- npm `>=10`

Node.js 内置 `node:sqlite` 在 Node.js 22.13 及以上可用；项目当前使用 Node.js 26.14.0。

## 初次运行

1. 在仓库根目录运行 `npm install`。
2. 将 `.env.example` 复制为 `.env`（PowerShell 可运行 `Copy-Item .env.example .env`）。
3. 运行 `npm run dev`。
4. 打开 <http://localhost:5173>；健康检查地址为 <http://localhost:3000/api/health>。

两个端口配置为严格端口：若被占用，服务会报错退出，不会静默改用其他端口。按需释放端口或调整 `.env` 中的 `PORT` 及 `frontend/vite.config.ts` 中的端口与代理目标。

## 检查与构建

- `npm run typecheck`：检查两个 workspace 的 TypeScript。
- `npm run build`：构建前端并编译后端。
- `npm run dev --workspace frontend` / `npm run dev --workspace backend`：单独启动对应服务。

## 环境配置

根目录 `.env.example` 列出支持的本地变量。`.env` 不应提交。`DATABASE_PATH` 相对路径以仓库根目录为基准；生成的数据库文件及 `data/` 均被忽略。

## 当前实现边界

健康检查仅验证后端响应和 SQLite 查询能力。初始化不会创建业务表，也不包含登录、物品管理或文件上传等产品功能。
