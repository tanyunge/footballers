# Footballers 上线交接文档

本文档基于当前仓库实际扫描结果整理，适合交给公司技术人员做部署、联调和上线验收。

## 1. 项目简介

Footballers 是一个以足球内容为核心的站点项目，当前仓库由三部分组成：

- `frontend/`：当前正在使用的主站前端，基于 Next.js 14 App Router。
- `backend/`：可选的 FastAPI 后端，提供文章、比赛、球队、新闻、同步任务等接口。
- `packages/shared-types/`：前后端共享的 TypeScript 类型定义。

当前主站以 `frontend/` 为准。仓库根目录下旧的 `src/`、`public/`、`next.config.js` 仍然存在，但不是当前主站入口。

## 2. 技术栈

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
- uv（Python 依赖与虚拟环境管理）

### 其他

- npm workspaces（根目录只保留了前端相关脚本）
- Nginx（建议作为生产反向代理）

## 3. 本地启动步骤

### 3.1 环境要求

建议准备以下运行环境：

- Node.js 18.17+，推荐 Node.js 20 LTS
- npm 9+
- Python 3.11+
- uv

### 3.2 仅启动前端

如果只是本地看页面、改 UI，可以只启动前端：

```powershell
Copy-Item .env.example frontend/.env.local
cd frontend
npm install
npm run dev
```

访问：

- `http://127.0.0.1:3000`

说明：

- 当前前端具备降级能力，后端不可用时，文章和比赛会退回到本地 fallback 数据。
- 因此前端单独启动也能跑起来。

### 3.3 启动完整栈

#### 终端 1：启动后端

```powershell
cd backend
uv sync
uv run uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

访问：

- `http://127.0.0.1:8000/api/v1/health`

#### 终端 2：启动前端

```powershell
Copy-Item .env.example frontend/.env.local
cd frontend
npm install
npm run dev
```

访问：

- `http://127.0.0.1:3000`

### 3.4 一键辅助脚本

仓库已提供本地辅助脚本：

- Windows：`setup-windows.ps1`
- Linux/macOS：`setup-linux.sh`

它们会安装前端依赖、同步后端环境，并启动前后端开发服务。

## 4. 构建与生产启动步骤

### 4.1 前端构建

在仓库根目录执行：

```powershell
npm --prefix frontend run build
```

或进入前端目录执行：

```powershell
cd frontend
npm run build
```

说明：

- 当前仓库已实际验证 `frontend` 的生产构建可以通过。
- 如果后端没有启动，构建阶段会看到 `/articles` 的 fallback 警告日志，但不会阻塞构建完成。

### 4.2 前端生产启动

```powershell
cd frontend
npm run start -- --hostname 0.0.0.0 --port 3000
```

### 4.3 后端生产启动

```powershell
cd backend
uv sync
uv run uvicorn app.main:app --host 0.0.0.0 --port 8000
```

说明：

- 后端启动时会自动初始化 SQLite 表结构并写入种子数据。
- 数据库默认文件为 `backend/data/footballers.db`。
- 当前后端更适合以单进程方式运行；如需多 worker，请先充分验证 SQLite 并发行为。

### 4.4 根目录常用脚本

根目录目前提供的是前端快捷脚本：

```powershell
npm run dev:frontend
npm run build:frontend
npm run lint:frontend
```

## 5. 环境变量说明

当前代码实际读取的环境变量只有一个：

| 变量名 | 所属服务 | 是否必填 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | 前端 | 否 | `http://127.0.0.1:8000/api/v1` | 前端访问后端 API 的基础地址 |

### 建议配置方式

- 将根目录 `.env.example` 复制为 `frontend/.env.local`
- 本地开发使用默认值即可
- 生产环境建议设置为站点域名下的 API 路径，例如：

```env
NEXT_PUBLIC_API_BASE_URL=https://footballers.example.com/api/v1
```

### 说明

- 当前后端代码没有读取单独的 `.env` 变量。
- 如果后续引入数据库、第三方 API Key、邮件等能力，再扩展环境变量即可。

## 6. 部署要求

### 推荐部署形态

推荐使用同域名部署：

- `https://your-domain.com/` -> Next.js 前端
- `https://your-domain.com/api/` -> FastAPI 后端

这样做的好处：

- 前端环境变量更简单
- 浏览器无需跨域访问
- 可以避免当前后端本地化 CORS 白名单带来的生产问题

### 服务器要求

- Linux 服务器一台
- Node.js 18.17+ 或 20 LTS
- Python 3.11+
- uv
- Nginx
- 可写目录权限：`backend/data/`

### 上线前必须注意

- 当前后端 `CORSMiddleware` 只放行了：
  - `http://localhost:3000`
  - `http://127.0.0.1:3000`
- 如果生产环境采用前后端分域部署，必须修改 `backend/app/main.py` 中的 `allow_origins`
- 如果采用同域名 Nginx 反代到 `/api`，通常无需额外处理 CORS

### 进程管理建议

建议用 `systemd`、`supervisor` 或其他进程守护方式管理：

- 一个 Next.js 前端进程
- 一个 FastAPI/Uvicorn 后端进程

## 7. Nginx 反向代理示例

下面是一个同域名部署示例。假设：

- 前端运行在 `127.0.0.1:3000`
- 后端运行在 `127.0.0.1:8000`
- 对外域名为 `footballers.example.com`

```nginx
server {
    listen 80;
    server_name footballers.example.com;

    client_max_body_size 20m;

    location /api/ {
        proxy_pass http://127.0.0.1:8000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /_next/ {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

对应的前端环境变量建议设置为：

```env
NEXT_PUBLIC_API_BASE_URL=https://footballers.example.com/api/v1
```

## 8. 常见故障排查

### 8.1 前端能打开，但接口报错

检查项：

- `frontend/.env.local` 是否存在
- `NEXT_PUBLIC_API_BASE_URL` 是否正确
- 后端是否已启动
- Nginx 的 `/api/` 反代是否生效

### 8.2 前端启动正常，但没有后端数据

当前前端会自动 fallback 到本地种子数据，因此页面可能“看起来没问题”，但实际上后端没连上。

建议检查：

- `http://127.0.0.1:8000/api/v1/health`
- `http://127.0.0.1:8000/api/v1/articles`

### 8.3 跨域报错

如果浏览器控制台出现 CORS 问题：

- 优先改成同域名 `/api` 反代部署
- 如果必须跨域部署，则修改 `backend/app/main.py` 里的 `allow_origins`

### 8.4 SQLite 文件写入失败

检查项：

- 运行用户是否对 `backend/data/` 有写权限
- 是否存在多个进程同时争抢 SQLite 文件

### 8.5 `uv sync` 或 Python 环境异常

建议检查：

- Python 版本是否为 3.11+
- `uv` 是否正确安装
- 后端目录是否存在旧虚拟环境残留问题

### 8.6 误启动了旧目录

当前主站在 `frontend/`。不要把根目录旧的 `src/` / `public/` 误认为当前线上入口。

## 9. 上线验收清单

上线完成后，建议至少完成以下检查：

- 前端 `npm --prefix frontend run build` 可以成功完成
- 前端生产服务可访问
- 后端 `GET /api/v1/health` 返回 `{"status":"ok"}`
- `GET /api/v1/articles` 返回文章列表
- 首页、`/articles`、`/worldcup`、`/contact` 可以正常打开
- 前端静态资源、图片、样式加载正常
- 页脚 `Company / Editorial / From the Archive` 链接可点击
- `frontend/.env.local` 或生产环境变量已正确配置 `NEXT_PUBLIC_API_BASE_URL`
- Nginx `/api/` 反代生效
- `backend/data/footballers.db` 可正常创建/写入
- 服务重启后页面仍可恢复

## 补充说明

- 当前生产构建已验证通过。
- 当前 `lint` 已验证通过。
- 后端启动校验已验证通过。
- 如果后续增加真实外部数据同步，建议再补充 API Key、日志、监控和备份策略文档。
