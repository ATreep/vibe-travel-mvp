# Tasks

## 阶段1：基础架构

- [x] T1: 创建后端项目结构
  - [x] 创建 Source/backend/ 目录结构
  - [x] 创建 package.json
  - [x] 创建 app.js 入口文件
  - [x] 创建 config/, controllers/, models/, routes/, middlewares/, utils/ 目录

- [x] T2: 创建前端项目结构
  - [x] 创建 Source/frontend/ 目录结构
  - [x] 创建 package.json
  - [x] 创建 vite.config.js
  - [x] 创建 index.html
  - [x] 创建 src/main.js
  - [x] 创建 components/, views/, router/, stores/, api/, assets/, utils/ 目录

- [x] T3: 创建数据库模型与初始化
  - [x] 创建所有数据模型（User, TravelExperience, Image, Video, ExperienceType, VisualStyle, NicheLevel, Favorite, Comment, Admin）
  - [x] 创建 database.js 配置文件
  - [x] 创建数据库初始化脚本

## 阶段2：后端业务模块

- [x] T4: 用户模块（后端）
  - [x] 实现用户注册接口
  - [x] 实现用户登录接口
  - [x] 实现获取当前用户信息接口
  - [x] 实现更新用户信息接口
  - [x] 创建 authMiddleware.js
  - [x] 创建 jwt.js 和 password.js 工具

- [x] T5: 内容展示模块（后端）
  - [x] 实现首页推荐列表接口
  - [x] 实现获取旅行体验详情接口
  - [x] 创建 experienceController.js

- [x] T6: 分类模块（后端）
  - [x] 实现获取体验类型列表接口
  - [x] 实现获取视觉风格列表接口
  - [x] 实现获取小众程度列表接口
  - [x] 实现筛选旅行体验列表接口
  - [x] 创建 categoryController.js

- [x] T7: 互动模块（后端）
  - [x] 实现收藏旅行体验接口
  - [x] 实现取消收藏接口
  - [x] 实现获取我的收藏列表接口
  - [x] 实现获取评论列表接口
  - [x] 实现发表评论接口
  - [x] 创建 favoriteController.js 和 commentController.js

- [x] T8: 后台管理模块（后端）
  - [x] 实现管理员登录接口
  - [x] 实现获取旅行体验列表（管理端）接口
  - [x] 实现创建旅行体验接口
  - [x] 实现更新旅行体验接口
  - [x] 实现删除旅行体验接口
  - [x] 实现获取用户列表（管理端）接口
  - [x] 实现获取数据统计接口
  - [x] 创建 adminController.js

## 阶段3：前端页面模块

- [x] T9: 登录/注册页面（前端）
  - [x] 创建 LoginView.vue
  - [x] 创建 RegisterView.vue
  - [x] 配置路由 router/index.js
  - [x] 创建 userStore.js
  - [x] 创建 auth.js API 封装

- [x] T10: 首页/内容详情（前端）
  - [x] 创建 HomeView.vue
  - [x] 创建 ExperienceDetailView.vue
  - [x] 创建 ExperienceCard.vue 组件
  - [x] 创建 MediaCarousel.vue 组件
  - [x] 创建 experienceStore.js
  - [x] 创建 experience.js 和 category.js API 封装

- [x] T11: 筛选页面（前端）
  - [x] 创建 FilterView.vue
  - [x] 创建 FilterOptions.vue 组件
  - [x] 创建 filterStore.js

- [x] T12: 个人中心（前端）
  - [x] 创建 ProfileView.vue
  - [x] 创建 FavoritesView.vue
  - [x] 创建 favorite.js API 封装

- [x] T13: 后台管理页面（前端）
  - [x] 创建 AdminLoginView.vue
  - [x] 创建 ExperienceListView.vue
  - [x] 创建 ExperienceEditView.vue
  - [x] 创建 UserListView.vue
  - [x] 创建 StatisticsView.vue

## 阶段4：单元测试

- [x] T14: 后端单元测试
  - [x] 为所有控制器编写单元测试
  - [x] 为所有模型编写单元测试

- [x] T15: 前端单元测试
  - [x] 为所有 Vue 组件编写单元测试
  - [x] 为所有 stores 编写单元测试

- [x] T16: API接口测试
  - [x] 为所有 API 接口编写集成测试

## 阶段5：环境搭建与脚本

- [x] T17: 搭建开发环境
  - [x] 安装后端依赖
  - [x] 安装前端依赖

- [x] T18: 编写 db_init.sh
  - [x] 编写数据库初始化脚本
  - [x] 创建至少5条高质量样例数据

- [x] T19: 编写 start.sh
  - [x] 编写项目启动脚本
  - [x] 自动执行数据库初始化
  - [x] 启动后端和前端服务
  - [x] 自动打开浏览器

- [x] T20: 编写 README.md
  - [x] 项目简介
  - [x] 技术栈说明
  - [x] 快速开始指南
  - [x] 样例后台账号说明

# Task Dependencies
- T3 depends on T1
- T4, T5, T6 depend on T3
- T7 depends on T3, T4
- T8 depends on T3, T4, T5, T7
- T9 depends on T2, T4
- T10 depends on T2, T5, T6
- T11 depends on T2, T6
- T12 depends on T2, T4, T7
- T13 depends on T2, T8
- T14 depends on T4, T5, T6, T7, T8
- T15 depends on T9, T10, T11, T12, T13
- T16 depends on T4, T5, T6, T7, T8
- T17 depends on T1-T16
- T18, T19, T20 depend on T17
