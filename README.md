# 100种不可思议旅行

一个轻量级的旅行体验分享 Web 应用，展示世界各地独特的旅行体验。

## 项目介绍

"100种不可思议旅行"是一个内容展示型 Web 应用，用户可以浏览、搜索和收藏各种独特的旅行体验。管理员可以管理内容和用户。

## 技术栈

### 前端
- Vue 3 - 前端框架
- Pinia - 状态管理
- Vue Router - 路由管理
- Axios - HTTP 客户端
- Vite - 构建工具
- Vitest - 单元测试框架

### 后端
- Node.js - 运行时环境
- Express.js - Web 框架
- SQLite - 数据库
- JWT - 身份认证
- bcryptjs - 密码加密
- Jest - 单元测试框架
- Supertest - API 集成测试

## 项目结构

```
travel_2/
├── Source/
│   ├── backend/          # 后端代码
│   │   ├── config/       # 配置文件
│   │   ├── models/       # 数据模型
│   │   ├── routes/       # 路由
│   │   ├── middleware/   # 中间件
│   │   ├── utils/        # 工具函数
│   │   ├── scripts/      # 脚本
│   │   └── tests/        # 测试
│   ├── frontend/         # 前端代码
│   │   ├── src/
│   │   │   ├── views/    # 页面组件
│   │   │   ├── components/ # 通用组件
│   │   │   ├── stores/   # Pinia 状态管理
│   │   │   ├── router/   # 路由配置
│   │   │   └── api/      # API 封装
│   │   └── tests/        # 测试
│   └── db_tmp/           # 数据库文件
├── db_init.sh            # 数据库初始化脚本
├── start.sh              # 项目启动脚本
└── README.md             # 项目说明文档
```

## 快速开始

### 环境要求
- Node.js >= 16.x
- npm >= 8.x

### 一键启动（推荐）

```bash
./start.sh
```

该脚本会自动：
1. 初始化数据库
2. 启动后端服务
3. 启动前端服务
4. 自动打开浏览器

### 手动启动

#### 1. 安装依赖

```bash
# 安装后端依赖
cd Source/backend
npm install

# 安装前端依赖
cd ../frontend
npm install
```

#### 2. 初始化数据库

```bash
# 在项目根目录运行
./db_init.sh
```

或者手动运行：

```bash
cd Source/backend
npm run init-db
```

#### 3. 启动服务

**启动后端：**
```bash
cd Source/backend
npm start
# 或开发模式（自动重启）
npm run dev
```

**启动前端：**
```bash
cd Source/frontend
npm run dev
```

#### 4. 访问应用

- 前端地址: http://localhost:5173
- 后端 API: http://localhost:3000

## 样例账号

### 普通用户
- 邮箱: `user1@example.com`
- 密码: `123456`

- 邮箱: `user2@example.com`
- 密码: `123456`

### 管理员
- 用户名: `admin`
- 密码: `123456`

## 功能特性

### 用户端
- 用户注册/登录
- 浏览旅行体验列表
- 查看旅行体验详情
- 按类型、风格、小众程度筛选
- 搜索功能
- 收藏旅行体验
- 发表评论
- 个人中心

### 管理端
- 管理员登录
- 旅行体验管理（增删改查）
- 用户管理
- 数据统计

## 开发指南

### 后端测试

```bash
cd Source/backend

# 运行所有测试
npm test

# 运行单元测试
npm run test:unit

# 运行集成测试
npm run test:integration
```

### 前端测试

```bash
cd Source/frontend

# 运行测试
npm test

# 运行测试并退出
npm run test:run
```

## 脚本说明

### db_init.sh
数据库初始化脚本，功能包括：
- 清空并重建数据库目录
- 创建数据库表结构
- 插入种子数据（5条高质量旅行体验）

### start.sh
项目启动脚本，功能包括：
- 自动执行 db_init.sh 初始化数据库
- 启动后端服务（端口 3000）
- 启动前端服务（端口 5173）
- 自动打开浏览器访问应用
- 按 Ctrl+C 可停止所有服务

## 许可证

MIT
