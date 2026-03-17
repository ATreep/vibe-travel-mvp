
# 100种不可思议旅行 - 项目架构文档

## 1. 项目概述

"100种不可思议旅行"是一个轻量级内容展示Web App，使用Vue3作为前端框架，Node.js作为后端，SQLite作为数据库。本文档定义了项目的代码目录架构和重要文件路径。

## 2. 目录结构

```
travel_2/
├── 产品设计/                          # 产品设计文档目录
│   ├── 功能说明文档.md
│   ├── UIUX设计文档.md
│   ├── 数据建模设计文档.md
│   └── 前后端接口契约文档.md
├── Source/                             # 开发环境与项目代码主目录
│   ├── db_tmp/                         # 数据库文件目录
│   │   └── app.db                      # SQLite数据库文件
│   ├── backend/                        # 后端代码
│   │   ├── src/                        # 源代码
│   │   │   ├── config/                 # 配置文件
│   │   │   ├── controllers/            # 控制器
│   │   │   ├── models/                 # 数据模型
│   │   │   ├── routes/                 # 路由
│   │   │   ├── middlewares/            # 中间件
│   │   │   ├── utils/                  # 工具函数
│   │   │   └── app.js                  # 应用入口
│   │   ├── package.json                # 后端依赖配置
│   │   └── README.md                   # 后端说明
│   ├── frontend/                       # 前端代码
│   │   ├── src/                        # 源代码
│   │   │   ├── components/             # 组件
│   │   │   ├── views/                  # 页面视图
│   │   │   ├── router/                 # 路由配置
│   │   │   ├── stores/                 # 状态管理
│   │   │   ├── api/                    # API接口
│   │   │   ├── assets/                 # 静态资源
│   │   │   ├── utils/                  # 工具函数
│   │   │   └── main.js                 # 应用入口
│   │   ├── public/                     # 公共资源
│   │   ├── index.html                  # HTML入口
│   │   ├── package.json                # 前端依赖配置
│   │   ├── vite.config.js              # Vite配置
│   │   └── README.md                   # 前端说明
│   ├── scripts/                        # 脚本目录
│   │   ├── init-db.js                  # 数据库初始化脚本
│   │   ├── start-dev.sh                # 开发环境启动脚本（macOS/Linux）
│   │   ├── start-dev.bat               # 开发环境启动脚本（Windows）
│   │   └── README.md                   # 脚本说明
│   └── README.md                       # Source目录说明
├── README.md                           # 项目根目录README
└── arch.md                             # 项目架构文档（本文件）
```

## 3. 重要文件路径说明

| 文件/目录 | 路径 | 说明 |
|----------|------|------|
| 数据库文件 | `/Users/treep/Dev/vibe_test/travel_2/Source/db_tmp/app.db` | SQLite数据库文件，存储所有应用数据 |
| 后端入口 | `/Users/treep/Dev/vibe_test/travel_2/Source/backend/src/app.js` | Node.js后端应用入口文件 |
| 前端入口 | `/Users/treep/Dev/vibe_test/travel_2/Source/frontend/src/main.js` | Vue3前端应用入口文件 |
| 数据库初始化脚本 | `/Users/treep/Dev/vibe_test/travel_2/Source/scripts/init-db.js` | 用于初始化数据库表结构和种子数据 |
| 开发环境启动脚本 | `/Users/treep/Dev/vibe_test/travel_2/Source/scripts/start-dev.sh` | macOS/Linux下一键启动前后端开发服务器 |
| 开发环境启动脚本 | `/Users/treep/Dev/vibe_test/travel_2/Source/scripts/start-dev.bat` | Windows下一键启动前后端开发服务器 |
| 项目根目录README | `/Users/treep/Dev/vibe_test/travel_2/README.md` | 项目整体说明文档 |
| 产品设计文档 | `/Users/treep/Dev/vibe_test/travel_2/产品设计/` | 包含所有产品设计相关文档 |

## 4. 技术栈

- **前端框架**: Vue 3
- **状态管理**: Pinia
- **路由**: Vue Router
- **HTTP客户端**: Axios
- **构建工具**: Vite
- **后端框架**: Express.js (Node.js)
- **数据库**: SQLite
- **ORM**: Sequelize (可选)

## 5. 开发环境配置

### 5.1 环境要求
- Node.js &gt;= 16.x
- npm &gt;= 8.x

### 5.2 初始化步骤
1. 安装后端依赖：`cd Source/backend && npm install`
2. 安装前端依赖：`cd Source/frontend && npm install`
3. 初始化数据库：`node Source/scripts/init-db.js`
4. 启动开发环境：运行 `Source/scripts/start-dev.sh` (macOS/Linux) 或 `Source/scripts/start-dev.bat` (Windows)

## 6. 数据库设计

数据库文件位于 `Source/db_tmp/app.db`，包含以下核心表：
- users - 用户表
- travel_experiences - 旅行体验表
- images - 图片表
- videos - 视频表
- experience_types - 体验类型表
- visual_styles - 视觉风格表
- niche_levels - 小众程度表
- favorites - 收藏表
- comments - 评论表
- admins - 管理员表

详细数据模型设计请参考 [数据建模设计文档.md](file:///Users/treep/Dev/vibe_test/travel_2/产品设计/数据建模设计文档.md)。

