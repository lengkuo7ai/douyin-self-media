# 🎬 抖音自媒体助手

全栈抖音自媒体内容管理平台 —— 数据看板、选题管理、AI 脚本生成、发布排期，一站式自媒体创作工具。

## ✨ 功能特性

- **📊 数据看板** — 播放量/粉丝/互动率统计卡片，播放趋势折线图，互动分布饼图
- **💡 选题管理** — 爆款选题收集、分类筛选、优先级评级、AI 智能生成选题
- **📝 脚本管理** — 脚本编辑器、版本管理、关联选题和视频、AI 自动生成脚本
- **🎥 视频管理** — 视频全生命周期跟踪（草稿→拍摄→剪辑→发布），数据自动汇总
- **📅 发布日历** — 内容排期日历、按月查看、拖拽调整日期
- **🤖 AI 智能助手** — 基于 Claude API 的选题生成、脚本撰写、标题优化
- **📈 数据分析** — 趋势变化图表、视频状态分布、视频表现排名

## 🛠 技术栈

| 层级 | 技术 |
|------|------|
| **前端** | React 19, Vite 6, Ant Design 5, Recharts, TanStack Query, Zustand |
| **后端** | Node.js, Express 4, TypeScript |
| **数据库** | SQLite (sql.js) |
| **AI** | Anthropic Claude API (Claude Sonnet 4) |
| **认证** | JWT (jsonwebtoken + bcryptjs) |

## 🚀 快速开始

### 1. 环境要求

- Node.js >= 18
- npm >= 9

### 2. 安装依赖

```bash
# 根目录
npm install

# 客户端
cd client && npm install --legacy-peer-deps

# 服务端
cd ../server && npm install
```

### 3. 配置环境变量

复制 `.env.example` 为 `.env`，填写必要配置：

```bash
cp .env.example .env
```

| 变量 | 说明 | 必填 |
|------|------|------|
| `PORT` | 服务器端口，默认 3001 | - |
| `JWT_SECRET` | JWT 签名密钥 | ✅ |
| `ANTHROPIC_API_KEY` | Claude API 密钥（AI 功能需要） | ❌ |

### 4. 初始化数据库

```bash
cd server && npm run seed
```

这会创建演示账号和示例数据。

**演示账号**: `demo@douyin.com` / `demo123`

### 5. 启动开发环境

```bash
# 从根目录同时启动前后端
npm run dev

# 或分别启动
npm run dev:client   # 前端 → http://localhost:5173
npm run dev:server   # 后端 → http://localhost:3001
```

### 6. 访问应用

打开浏览器访问 **http://localhost:5173**

## 📁 项目结构

```
douyin-self-media/
├── client/                    # React 前端
│   └── src/
│       ├── api/               # API 请求函数
│       ├── components/        # 组件
│       │   ├── layout/        # 布局组件
│       │   ├── dashboard/     # 看板组件
│       │   ├── ideas/         # 选题组件
│       │   ├── scripts/       # 脚本组件
│       │   ├── calendar/      # 日历组件
│       │   └── common/        # 通用组件
│       ├── hooks/             # TanStack Query hooks
│       ├── pages/             # 页面组件
│       ├── router/            # 路由配置
│       ├── stores/            # Zustand 状态
│       └── utils/             # 工具函数
├── server/                    # Express 后端
│   └── src/
│       ├── config/            # 环境配置、数据库
│       ├── controllers/       # 路由控制器
│       ├── database/          # 迁移、种子数据
│       │   └── migrations/    # SQL 迁移文件
│       ├── middleware/        # 中间件
│       ├── routes/            # 路由定义
│       ├── services/          # 业务逻辑
│       └── types/             # TypeScript 类型
├── data/                      # SQLite 数据库文件 (gitignored)
├── .env.example               # 环境变量模板
└── package.json               # 根 monorepo 配置
```

## 🔌 API 接口

| 模块 | 方法 | 路径 | 说明 |
|------|------|------|------|
| 认证 | POST | `/api/auth/register` | 注册 |
| 认证 | POST | `/api/auth/login` | 登录 |
| 认证 | GET | `/api/auth/me` | 当前用户 |
| 看板 | GET | `/api/dashboard/overview` | 统计概览 |
| 看板 | GET | `/api/dashboard/trends` | 趋势数据 |
| 选题 | CRUD | `/api/ideas` | 选题管理 |
| 脚本 | CRUD | `/api/scripts` | 脚本管理 |
| 视频 | CRUD | `/api/videos` | 视频管理 |
| 日历 | CRUD | `/api/schedule` | 排期管理 |
| AI | POST | `/api/ai/generate-ideas` | AI 生成选题 |
| AI | POST | `/api/ai/generate-script` | AI 生成脚本 |
| AI | POST | `/api/ai/optimize-title` | AI 优化标题 |

## 📝 后续计划

- [ ] 视频文件上传与云存储
- [ ] 多账号矩阵管理
- [ ] 数据导出（Excel/PDF）
- [ ] 团队协作功能
- [ ] 抖音官方 API 对接（自动拉取真实数据）
- [ ] 移动端适配
- [ ] Docker 部署支持
