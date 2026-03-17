# 100种不可思议旅行 - 项目任务说明文档

## 1. 项目概述

本文档定义了"100种不可思议旅行"Web App的开发任务，采用DAG（有向无环图）方式记录任务先后顺序。

### 1.1 技术栈
- **前端**: Vue3 + Pinia + Vue Router + Axios + Vite
- **后端**: Node.js + Express.js
- **数据库**: SQLite

### 1.2 重要说明
1. 开发环境应在所有项目代码实现后再搭建
2. 项目启动脚本（start.sh）、数据库初始化脚本（db_init.sh）与README.md需所有任务完成以后再编写
3. 三个文件均位于根目录下
4. 需要为每个Vue模块、后端业务函数和API接口编写单元测试

---

## 2. 任务DAG图

```
┌─────────────────────────────────────────────────────────────────┐
│                        第一阶段：基础架构                          │
└─────────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┴───────────────┐
              │                               │
              ▼                               ▼
    ┌───────────────────┐          ┌───────────────────┐
    │  T1: 创建后端     │          │  T2: 创建前端     │
    │  项目结构         │          │  项目结构         │
    └───────────────────┘          └───────────────────┘
              │                               │
              └───────────────┬───────────────┘
                              │
                              ▼
                    ┌───────────────────┐
                    │  T3: 创建数据库    │
                    │  模型与初始化      │
                    └───────────────────┘
                              │
┌─────────────────────────────┼─────────────────────────────┐
│                             │                             │
▼                             ▼                             ▼
┌───────────────────┐ ┌───────────────────┐ ┌───────────────────┐
│  T4: 用户模块     │ │  T5: 内容展示     │ │  T6: 分类模块     │
│  (后端)           │ │  模块(后端)       │ │  (后端)           │
└───────────────────┘ └───────────────────┘ └───────────────────┘
         │                     │                     │
         └─────────────────────┼─────────────────────┘
                               │
                               ▼
                    ┌───────────────────┐
                    │  T7: 互动模块     │
                    │  (后端)           │
                    └───────────────────┘
                               │
                               ▼
                    ┌───────────────────┐
                    │  T8: 后台管理     │
                    │  模块(后端)       │
                    └───────────────────┘
                               │
┌──────────────────────────────┼──────────────────────────────┐
│                              │                              │
▼                              ▼                              ▼
┌───────────────────┐  ┌───────────────────┐  ┌───────────────────┐
│  T9: 登录/注册    │  │  T10: 首页/内容   │  │  T11: 筛选页面    │
│  页面(前端)       │  │  详情(前端)       │  │  (前端)           │
└───────────────────┘  └───────────────────┘  └───────────────────┘
         │                      │                      │
         └──────────────────────┼──────────────────────┘
                                │
                                ▼
                     ┌───────────────────┐
                     │  T12: 个人中心    │
                     │  (前端)           │
                     └───────────────────┘
                                │
                                ▼
                     ┌───────────────────┐
                     │  T13: 后台管理    │
                     │  页面(前端)       │
                     └───────────────────┘
                                │
┌───────────────────────────────┼───────────────────────────────┐
│                               │                               │
▼                               ▼                               ▼
┌───────────────────┐   ┌───────────────────┐   ┌───────────────────┐
│  T14: 后端单元    │   │  T15: 前端单元    │   │  T16: API接口     │
│  测试             │   │  测试             │   │  测试             │
└───────────────────┘   └───────────────────┘   └───────────────────┘
         │                       │                       │
         └───────────────────────┼───────────────────────┘
                                 │
                                 ▼
                      ┌───────────────────┐
                      │  T17: 搭建开发     │
                      │  环境             │
                      └───────────────────┘
                                 │
         ┌───────────────────────┼───────────────────────┐
         │                       │                       │
         ▼                       ▼                       ▼
┌───────────────────┐  ┌───────────────────┐  ┌───────────────────┐
│  T18: 编写        │  │  T19: 编写        │  │  T20: 编写        │
│  db_init.sh       │  │  start.sh         │  │  README.md        │
└───────────────────┘  └───────────────────┘  └───────────────────┘
```

---

## 3. 任务详细说明

### 第一阶段：基础架构

#### T1: 创建后端项目结构
- **任务描述**: 创建后端项目目录结构，配置package.json
- **依赖**: 无
- **输出文件**:
  - Source/backend/package.json
  - Source/backend/src/app.js
  - Source/backend/src/config/
  - Source/backend/src/controllers/
  - Source/backend/src/models/
  - Source/backend/src/routes/
  - Source/backend/src/middlewares/
  - Source/backend/src/utils/

#### T2: 创建前端项目结构
- **任务描述**: 创建前端项目目录结构，配置package.json和vite.config.js
- **依赖**: 无
- **输出文件**:
  - Source/frontend/package.json
  - Source/frontend/vite.config.js
  - Source/frontend/index.html
  - Source/frontend/src/main.js
  - Source/frontend/src/components/
  - Source/frontend/src/views/
  - Source/frontend/src/router/
  - Source/frontend/src/stores/
  - Source/frontend/src/api/
  - Source/frontend/src/assets/
  - Source/frontend/src/utils/

#### T3: 创建数据库模型与初始化
- **任务描述**: 创建SQLite数据库表结构，编写数据模型
- **依赖**: T1
- **输出文件**:
  - Source/backend/src/models/User.js
  - Source/backend/src/models/TravelExperience.js
  - Source/backend/src/models/Image.js
  - Source/backend/src/models/Video.js
  - Source/backend/src/models/ExperienceType.js
  - Source/backend/src/models/VisualStyle.js
  - Source/backend/src/models/NicheLevel.js
  - Source/backend/src/models/Favorite.js
  - Source/backend/src/models/Comment.js
  - Source/backend/src/models/Admin.js
  - Source/backend/src/config/database.js

---

### 第二阶段：后端业务模块

#### T4: 用户模块（后端）
- **任务描述**: 实现用户注册、登录、信息获取与更新
- **依赖**: T3
- **API接口**:
  - POST /api/v1/auth/register - 用户注册
  - POST /api/v1/auth/login - 用户登录
  - GET /api/v1/user/info - 获取当前用户信息
  - PUT /api/v1/user/info - 更新用户信息
- **输出文件**:
  - Source/backend/src/controllers/userController.js
  - Source/backend/src/routes/authRoutes.js
  - Source/backend/src/routes/userRoutes.js
  - Source/backend/src/middlewares/authMiddleware.js
  - Source/backend/src/utils/jwt.js
  - Source/backend/src/utils/password.js

#### T5: 内容展示模块（后端）
- **任务描述**: 实现旅行体验的列表获取、详情获取
- **依赖**: T3
- **API接口**:
  - GET /api/v1/experiences/recommend - 首页推荐列表
  - GET /api/v1/experiences/{experienceId} - 获取旅行体验详情
- **输出文件**:
  - Source/backend/src/controllers/experienceController.js
  - Source/backend/src/routes/experienceRoutes.js

#### T6: 分类模块（后端）
- **任务描述**: 实现体验类型、视觉风格、小众程度的列表获取
- **依赖**: T3
- **API接口**:
  - GET /api/v1/categories/experience-types - 获取体验类型列表
  - GET /api/v1/categories/visual-styles - 获取视觉风格列表
  - GET /api/v1/categories/niche-levels - 获取小众程度列表
  - GET /api/v1/experiences - 筛选旅行体验列表
- **输出文件**:
  - Source/backend/src/controllers/categoryController.js
  - Source/backend/src/routes/categoryRoutes.js

#### T7: 互动模块（后端）
- **任务描述**: 实现收藏、评论功能
- **依赖**: T3, T4
- **API接口**:
  - POST /api/v1/favorites - 收藏旅行体验
  - DELETE /api/v1/favorites/{experienceId} - 取消收藏
  - GET /api/v1/favorites - 获取我的收藏列表
  - GET /api/v1/experiences/{experienceId}/comments - 获取评论列表
  - POST /api/v1/experiences/{experienceId}/comments - 发表评论
- **输出文件**:
  - Source/backend/src/controllers/favoriteController.js
  - Source/backend/src/controllers/commentController.js
  - Source/backend/src/routes/favoriteRoutes.js
  - Source/backend/src/routes/commentRoutes.js

#### T8: 后台管理模块（后端）
- **任务描述**: 实现后台管理功能
- **依赖**: T3, T4, T5, T7
- **API接口**:
  - POST /api/v1/admin/auth/login - 管理员登录
  - GET /api/v1/admin/experiences - 获取旅行体验列表（管理端）
  - POST /api/v1/admin/experiences - 创建旅行体验
  - PUT /api/v1/admin/experiences/{experienceId} - 更新旅行体验
  - DELETE /api/v1/admin/experiences/{experienceId} - 删除旅行体验
  - GET /api/v1/admin/users - 获取用户列表（管理端）
  - GET /api/v1/admin/statistics - 获取数据统计
- **输出文件**:
  - Source/backend/src/controllers/adminController.js
  - Source/backend/src/routes/adminRoutes.js

---

### 第三阶段：前端页面模块

#### T9: 登录/注册页面（前端）
- **任务描述**: 实现登录、注册页面及路由
- **依赖**: T2, T4
- **Vue组件**:
  - Source/frontend/src/views/LoginView.vue
  - Source/frontend/src/views/RegisterView.vue
  - Source/frontend/src/router/index.js（配置路由）
- **状态管理**:
  - Source/frontend/src/stores/userStore.js
- **API封装**:
  - Source/frontend/src/api/auth.js

#### T10: 首页/内容详情（前端）
- **任务描述**: 实现首页、内容详情页
- **依赖**: T2, T5, T6
- **Vue组件**:
  - Source/frontend/src/views/HomeView.vue
  - Source/frontend/src/views/ExperienceDetailView.vue
  - Source/frontend/src/components/ExperienceCard.vue
  - Source/frontend/src/components/MediaCarousel.vue
- **状态管理**:
  - Source/frontend/src/stores/experienceStore.js
- **API封装**:
  - Source/frontend/src/api/experience.js
  - Source/frontend/src/api/category.js

#### T11: 筛选页面（前端）
- **任务描述**: 实现筛选页面
- **依赖**: T2, T6
- **Vue组件**:
  - Source/frontend/src/views/FilterView.vue
  - Source/frontend/src/components/FilterOptions.vue
- **状态管理**:
  - Source/frontend/src/stores/filterStore.js

#### T12: 个人中心（前端）
- **任务描述**: 实现个人中心页面、收藏列表
- **依赖**: T2, T4, T7
- **Vue组件**:
  - Source/frontend/src/views/ProfileView.vue
  - Source/frontend/src/views/FavoritesView.vue
- **API封装**:
  - Source/frontend/src/api/favorite.js

#### T13: 后台管理页面（前端）
- **任务描述**: 实现后台管理页面
- **依赖**: T2, T8
- **Vue组件**:
  - Source/frontend/src/views/admin/AdminLoginView.vue
  - Source/frontend/src/views/admin/ExperienceListView.vue
  - Source/frontend/src/views/admin/ExperienceEditView.vue
  - Source/frontend/src/views/admin/UserListView.vue
  - Source/frontend/src/views/admin/StatisticsView.vue

---

### 第四阶段：单元测试

#### T14: 后端单元测试
- **任务描述**: 为后端业务函数编写单元测试
- **依赖**: T4, T5, T6, T7, T8
- **测试框架**: Jest 或 Mocha
- **测试文件**:
  - Source/backend/tests/unit/userController.test.js
  - Source/backend/tests/unit/experienceController.test.js
  - Source/backend/tests/unit/categoryController.test.js
  - Source/backend/tests/unit/favoriteController.test.js
  - Source/backend/tests/unit/commentController.test.js
  - Source/backend/tests/unit/adminController.test.js
  - Source/backend/tests/unit/models.test.js

#### T15: 前端单元测试
- **任务描述**: 为每个Vue模块编写单元测试
- **依赖**: T9, T10, T11, T12, T13
- **测试框架**: Vitest + Vue Test Utils
- **测试文件**:
  - Source/frontend/tests/unit/views/LoginView.test.js
  - Source/frontend/tests/unit/views/RegisterView.test.js
  - Source/frontend/tests/unit/views/HomeView.test.js
  - Source/frontend/tests/unit/views/ExperienceDetailView.test.js
  - Source/frontend/tests/unit/views/FilterView.test.js
  - Source/frontend/tests/unit/views/ProfileView.test.js
  - Source/frontend/tests/unit/views/FavoritesView.test.js
  - Source/frontend/tests/unit/components/ExperienceCard.test.js
  - Source/frontend/tests/unit/stores/userStore.test.js
  - Source/frontend/tests/unit/stores/experienceStore.test.js

#### T16: API接口测试
- **任务描述**: 为所有API接口编写集成测试
- **依赖**: T4, T5, T6, T7, T8
- **测试框架**: Supertest
- **测试文件**:
  - Source/backend/tests/integration/authRoutes.test.js
  - Source/backend/tests/integration/userRoutes.test.js
  - Source/backend/tests/integration/experienceRoutes.test.js
  - Source/backend/tests/integration/categoryRoutes.test.js
  - Source/backend/tests/integration/favoriteRoutes.test.js
  - Source/backend/tests/integration/commentRoutes.test.js
  - Source/backend/tests/integration/adminRoutes.test.js

---

### 第五阶段：环境搭建与脚本

#### T17: 搭建开发环境
- **任务描述**: 配置开发环境，安装依赖
- **依赖**: T1-T16
- **操作**:
  - 安装后端依赖: cd Source/backend && npm install
  - 安装前端依赖: cd Source/frontend && npm install
- **输出文件**:
  - Source/backend/node_modules/
  - Source/frontend/node_modules/

#### T18: 编写 db_init.sh
- **任务描述**: 编写数据库初始化脚本
- **依赖**: T17
- **位置**: /Users/treep/Dev/vibe_test/travel_2/db_init.sh
- **功能**:
  - 创建数据库文件
  - 初始化表结构
  - 插入种子数据

#### T19: 编写 start.sh
- **任务描述**: 编写项目启动脚本
- **依赖**: T17
- **位置**: /Users/treep/Dev/vibe_test/travel_2/start.sh
- **功能**:
  - 启动后端服务
  - 启动前端开发服务器
  - 输出访问地址

#### T20: 编写 README.md
- **任务描述**: 编写项目说明文档
- **依赖**: T17, T18, T19
- **位置**: /Users/treep/Dev/vibe_test/travel_2/README.md
- **内容**:
  - 项目简介
  - 技术栈
  - 项目结构
  - 快速开始
  - 开发指南
  - 脚本说明

---

## 4. 任务执行顺序总结

### 阶段1: 基础架构 (T1-T3)
1. T1, T2 (并行)
2. T3

### 阶段2: 后端业务模块 (T4-T8)
1. T4, T5, T6 (并行)
2. T7
3. T8

### 阶段3: 前端页面模块 (T9-T13)
1. T9, T10, T11 (并行)
2. T12
3. T13

### 阶段4: 单元测试 (T14-T16)
1. T14, T15, T16 (并行)

### 阶段5: 环境搭建与脚本 (T17-T20)
1. T17
2. T18, T19, T20 (并行)

---

## 5. 文件清单

### 根目录文件（最后编写）
- db_init.sh
- start.sh
- README.md

### Source/backend/
- package.json
- src/app.js
- src/config/database.js
- src/controllers/userController.js
- src/controllers/experienceController.js
- src/controllers/categoryController.js
- src/controllers/favoriteController.js
- src/controllers/commentController.js
- src/controllers/adminController.js
- src/models/User.js
- src/models/TravelExperience.js
- src/models/Image.js
- src/models/Video.js
- src/models/ExperienceType.js
- src/models/VisualStyle.js
- src/models/NicheLevel.js
- src/models/Favorite.js
- src/models/Comment.js
- src/models/Admin.js
- src/routes/authRoutes.js
- src/routes/userRoutes.js
- src/routes/experienceRoutes.js
- src/routes/categoryRoutes.js
- src/routes/favoriteRoutes.js
- src/routes/commentRoutes.js
- src/routes/adminRoutes.js
- src/middlewares/authMiddleware.js
- src/utils/jwt.js
- src/utils/password.js
- tests/unit/*.test.js
- tests/integration/*.test.js

### Source/frontend/
- package.json
- vite.config.js
- index.html
- src/main.js
- src/views/LoginView.vue
- src/views/RegisterView.vue
- src/views/HomeView.vue
- src/views/ExperienceDetailView.vue
- src/views/FilterView.vue
- src/views/ProfileView.vue
- src/views/FavoritesView.vue
- src/views/admin/*.vue
- src/components/ExperienceCard.vue
- src/components/MediaCarousel.vue
- src/components/FilterOptions.vue
- src/router/index.js
- src/stores/userStore.js
- src/stores/experienceStore.js
- src/stores/filterStore.js
- src/api/auth.js
- src/api/experience.js
- src/api/category.js
- src/api/favorite.js
- tests/unit/**/*.test.js

### Source/db_tmp/
- app.db
