# 工程架构

## 组成

- `frontend/`：Vue 3 + TypeScript + Vite 单页应用；Vant、Vue Router、Pinia 已纳入依赖。
- `backend/`：Express + TypeScript HTTP API。
- 根目录 npm Workspaces 统一管理前后端依赖与脚本。
- SQLite 通过 Node.js 内置 `node:sqlite` 连接；初始化时只设置连接及外键检查，不创建业务表。

## 本地请求链路

浏览器访问 Vite（`127.0.0.1:5173`），`/api` 请求经开发代理转发到 Express（`127.0.0.1:3000`）。`GET /api/health` 执行 SQLite `SELECT 1` 并返回 API 与数据库状态。

SQLite 文件默认位于仓库根目录 `data/storage.sqlite`，由 `.gitignore` 排除。默认监听端口及数据库路径可通过根目录 `.env` 配置。

## 当前边界

本项目尚未实现业务 API、认证、正式数据模型、上传服务或生产部署配置。新增这些能力前需先确认需求。
