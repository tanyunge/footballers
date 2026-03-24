# Footballers

Footballers 是一个足球内容站点项目，当前仓库包含：

- `frontend/`：主站前端，基于 Next.js 14 App Router
- `backend/`：FastAPI 后端，提供文章、比赛、球队、新闻和同步任务接口
- `packages/shared-types/`：共享 TypeScript 类型定义

当前真正使用的主站入口是 `frontend/`。根目录旧的 `src/`、`public/`、`next.config.js` 仍然保留，但不是当前主应用。

## 目录结构

```text
footballers/
  backend/                  FastAPI + SQLite
  frontend/                 Next.js 14 主站
  packages/shared-types/    前后端共享类型

  covers/                   原始封面素材
  example/                  参考材料
  src/                      旧结构，非当前主站入口
  public/                   旧结构静态资源
```

## 技术栈

### 前端

- Next.js 14
- React 18
- TypeScript 5
- Tailwind CSS 3

### 后端

- Python 3.11+
- FastAPI
- Uvicorn
- SQLite
- uv

## 环境要求

建议使用以下版本：

- Node.js 18.17+，推荐 20 LTS
- npm 9+
- Python 3.11+
- uv

## 快速开始

### 仅启动前端

如果只需要查看页面或改样式：

```powershell
Copy-Item .env.example frontend/.env.local
cd frontend
npm install
npm run dev
```

访问：

- `http://127.0.0.1:3000`

说明：

- 当前前端在后端不可用时会自动使用本地 fallback 数据
- 因此前端可以独立运行

### 启动完整栈

#### 启动后端

```powershell
cd backend
uv sync
uv run uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

后端接口：

- `http://127.0.0.1:8000/api/v1/health`

#### 启动前端

新开一个终端执行：

```powershell
Copy-Item .env.example frontend/.env.local
cd frontend
npm install
npm run dev
```

前端地址：

- `http://127.0.0.1:3000`

## 环境变量

当前代码实际读取的环境变量只有一个：

| 变量名 | 默认值 | 说明 |
| --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | `http://127.0.0.1:8000/api/v1` | 前端请求后端 API 的基础地址 |

建议做法：

1. 将根目录 `.env.example` 复制为 `frontend/.env.local`
2. 按实际环境修改变量值

## 构建与生产启动

### 前端构建

```powershell
npm --prefix frontend run build
```

### 前端生产启动

```powershell
cd frontend
npm run start -- --hostname 0.0.0.0 --port 3000
```

### 后端生产启动

```powershell
cd backend
uv sync
uv run uvicorn app.main:app --host 0.0.0.0 --port 8000
```

说明：

- 后端会自动初始化 SQLite 数据库
- 默认数据库文件为 `backend/data/footballers.db`
- 当前仓库已验证 `frontend` 的生产构建可以通过

## 根目录常用脚本

```powershell
npm run dev:frontend
npm run build:frontend
npm run lint:frontend
```

## 后端 API 概览

当前主要接口：

- `GET /api/v1/health`
- `GET /api/v1/articles`
- `GET /api/v1/articles/{article_id}`
- `GET /api/v1/matches/today`
- `GET /api/v1/competitions`
- `GET /api/v1/teams`
- `GET /api/v1/news`
- `GET /api/v1/providers`
- `GET /api/v1/sync-jobs`
- `POST /api/v1/admin/sync/{provider}`

## 数据同步脚本

Windows：

```powershell
.\sync-data.ps1 -Provider espn -League eng.1 -DryRun
.\sync-data.ps1 -All
```

Linux/macOS：

```bash
./sync-data.sh --provider espn --league fifa.world --dry-run
./sync-data.sh --all
```

说明：

- 当前同步能力基于 ESPN 和 TheSportsDB
- 更适合演示、试跑和种子数据补充
- 还不是完整的生产级同步流水线

## 部署说明

更完整的上线交接文档见：

- [`DEPLOY.md`](C:\Users\19734\Documents\trae_projects\footballers%20-%20副本\DEPLOY.md)

其中包含：

- 项目简介
- 技术栈
- 本地启动步骤
- 构建与生产启动
- 环境变量说明
- 部署要求
- Nginx 反向代理示例
- 常见故障排查
- 上线验收清单

## 额外说明

- 当前推荐部署的主站是 `frontend/`
- 若前后端分域部署，需要调整 `backend/app/main.py` 中的 CORS 白名单
- 若同域名通过 Nginx 将 `/api/` 反代到后端，部署会更简单
