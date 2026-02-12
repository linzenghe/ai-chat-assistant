# HighEQ Cloudflare Worker + D1 部署指南

## 1. 前置准备

- 安装 [Node.js](https://nodejs.org/) 18+
- 安装 Wrangler CLI: `npm install -g wrangler`
- 登录 Cloudflare: `wrangler login`

## 2. 安装依赖

```bash
cd cloudflare-worker
npm install
```

## 3. D1 数据库信息

数据库已创建，配置如下（已写入 `wrangler.toml`）:

- **binding**: `high_eq_db`
- **database_name**: `high-eq-db`
- **database_id**: `5f3a0923-26c0-4532-a0ae-c1b029ef47ee`

## 4. 初始化数据库

```bash
# 初始化表结构
npm run db:init

# 插入种子数据
npm run db:seed
```

本地开发时使用:
```bash
npm run db:init-local
npm run db:seed-local
```

## 5. 配置环境变量

在 `wrangler.toml` 中修改:
- `CORS_ORIGIN`: 你的前端域名 (如 `https://higheq.vercel.app`)
- `ADMIN_JWT_SECRET`: 改为一个安全的随机字符串

对于生产环境的密钥, 建议使用 Wrangler secrets:
```bash
wrangler secret put ADMIN_JWT_SECRET
```

## 6. 修改管理员密码

在 `seed.sql` 中的 admin 密码是占位符。部署前请:

1. 使用 bcrypt 生成密码 hash
2. 在 D1 控制台或通过 SQL 更新密码

或者在首次登录后通过 API 更改密码。

## 7. 本地开发

```bash
npm run dev
# Worker 运行在 http://localhost:8787
```

## 8. 部署到 Cloudflare

```bash
npm run deploy
```

## API 概览

### 公开接口
| Method | Path | 说明 |
|--------|------|------|
| GET | `/api/scenes` | 获取启用的场景列表 |
| GET | `/api/tones` | 获取语气列表 |
| GET | `/api/cases` | 获取已发布的案例 |
| GET | `/api/prompts/match?scene=&tone=` | 匹配最佳 Prompt |
| POST | `/api/users` | 注册/更新用户 |
| GET | `/api/conversations?user_id=` | 获取用户对话列表 |
| POST | `/api/conversations` | 创建对话 |
| PUT | `/api/conversations/:id` | 更新对话 |
| DELETE | `/api/conversations/:id` | 删除对话 |
| GET | `/api/conversations/:id/messages` | 获取对话消息 |
| POST | `/api/conversations/:id/messages` | 添加消息 |

### 管理接口 (需 Bearer Token)
| Method | Path | 说明 |
|--------|------|------|
| POST | `/api/admin/login` | 管理员登录 |
| GET/POST | `/api/admin/scenes` | 场景管理 |
| PUT/DELETE | `/api/admin/scenes/:id` | 场景操作 |
| GET/POST | `/api/admin/prompts` | Prompt 管理 |
| PUT/DELETE | `/api/admin/prompts/:id` | Prompt 操作 |
| GET | `/api/admin/users` | 用户列表 |
| GET | `/api/admin/users/:id/conversations` | 用户对话历史 |
| DELETE | `/api/admin/users/:id` | 删除用户 |
| GET/POST | `/api/admin/cases` | 案例管理 |
| PUT/DELETE | `/api/admin/cases/:id` | 案例操作 |
