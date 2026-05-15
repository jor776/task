# 任务管理系统

一个完整的任务管理系统，支持任务创建、编辑、删除、分类管理和标签功能。

## 技术栈

### 后端
- Java 17
- Spring Boot 3.2.0
- Spring Data JPA
- MySQL 8.0+
- Maven

### 前端
- Vue 3.4
- Vite 5.0
- Vue Router 4.2
- Pinia 2.1
- Axios 1.6

## 项目结构

```
task-manager/
├── backend/              # Spring Boot后端
│   ├── src/main/java/com/taskmanager/taskmanager/
│   │   ├── controller/  # REST API控制器
│   │   ├── entity/      # JPA实体类
│   │   ├── repository/  # 数据访问层
│   │   ├── service/     # 业务逻辑层
│   │   ├── dto/         # 数据传输对象
│   │   └── config/      # 配置类
│   ├── src/main/resources/
│   │   └── application.yml
│   └── pom.xml
├── frontend/             # Vue.js前端
│   ├── src/
│   │   ├── api/         # API接口
│   │   ├── components/  # Vue组件
│   │   ├── views/       # 页面视图
│   │   ├── store/       # Pinia状态管理
│   │   ├── router/      # 路由配置
│   │   ├── App.vue
│   │   ├── main.js
│   │   └── style.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── database/             # 数据库脚本
    └── schema.sql
```

## 功能特性

### 任务管理
- ✅ 创建、编辑、删除任务
- ✅ 设置任务标题、描述
- ✅ 状态管理（待处理、进行中、已完成、已取消）
- ✅ 优先级设置（低、中、高、紧急）
- ✅ 截止日期管理
- ✅ 标签管理

### 分类管理
- ✅ 创建、编辑、删除分类
- ✅ 自定义分类颜色
- ✅ 按分类筛选任务

### 数据统计
- ✅ 任务数量统计
- ✅ 状态分布展示
- ✅ 按日期范围查询任务

## 安装和运行

### 1. 数据库设置

首先创建MySQL数据库：

```sql
CREATE DATABASE task_manager;
```

导入数据库表结构：

```bash
mysql -u root -p task_manager < database/schema.sql
```

### 2. 后端设置

进入后端目录并安装依赖：

```bash
cd backend
mvn clean install
```

修改 `src/main/resources/application.yml` 中的数据库连接配置：

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/task_manager
    username: root
    password: 你的密码
```

启动后端服务：

```bash
mvn spring-boot:run
```

后端服务将在 http://localhost:8080 运行

### 3. 前端设置

进入前端目录并安装依赖：

```bash
cd frontend
npm install
```

启动前端开发服务器：

```bash
npm run dev
```

前端服务将在 http://localhost:3000 运行

## API 接口

### 任务相关 API

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/tasks | 获取所有任务 |
| GET | /api/tasks/{id} | 获取单个任务 |
| POST | /api/tasks | 创建任务 |
| PUT | /api/tasks/{id} | 更新任务 |
| PATCH | /api/tasks/{id}/status | 更新任务状态 |
| DELETE | /api/tasks/{id} | 删除任务 |
| GET | /api/tasks/status/{status} | 按状态筛选 |
| GET | /api/tasks/priority/{priority} | 按优先级筛选 |
| GET | /api/tasks/category/{category} | 按分类筛选 |
| GET | /api/tasks/date-range | 按日期范围筛选 |
| GET | /api/tasks/search | 搜索任务 |

### 分类相关 API

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/categories | 获取所有分类 |
| GET | /api/categories/{id} | 获取单个分类 |
| POST | /api/categories | 创建分类 |
| PUT | /api/categories/{id} | 更新分类 |
| DELETE | /api/categories/{id} | 删除分类 |

### 标签相关 API

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/tags | 获取所有标签 |
| GET | /api/tags/{id} | 获取单个标签 |
| POST | /api/tags | 创建标签 |
| PUT | /api/tags/{id} | 更新标签 |
| DELETE | /api/tags/{id} | 删除标签 |

## 使用说明

### 创建任务
1. 访问 http://localhost:3000/tasks/new
2. 填写任务信息（标题必填）
3. 选择分类、优先级、截止日期
4. 点击"创建"按钮

### 查看任务
1. 访问 http://localhost:3000/tasks
2. 查看所有任务列表
3. 点击任务卡片查看详情

### 管理分类
1. 访问 http://localhost:3000/categories
2. 创建或编辑分类
3. 为任务设置分类

## 技术亮点

1. **前后端分离架构**
   - Spring Boot RESTful API
   - Vue 3 SPA 前端
   - Vue Router 路由管理
   - Pinia 状态管理

2. **RESTful API 设计**
   - 标准化接口规范
   - 统一的响应格式
   - 完整的 CRUD 操作

3. **响应式设计**
   - CSS Grid 布局
   - 移动端适配
   - 流畅的动画效果

4. **代码质量**
   - Entity-Repository-Service-Controller 分层架构
   - DTO 模式封装数据传输
   - 参数验证和错误处理
   - TypeScript 风格的类型安全

## 部署说明

### 后端部署

```bash
# 打包
mvn clean package

# 运行 JAR
java -jar target/task-manager-backend-1.0.0.jar
```

### 前端部署

```bash
# 构建
npm run build

# 部署到静态服务器
# 将 dist 目录部署到 Nginx 或其他静态服务器
```

## 许可证

MIT License

## 作者

任务管理系统开发团队

## 更新日志

### v1.0.0 (2026-05-12)
- 🎉 初始版本发布
- ✨ 完整的任务管理功能
- ✨ 分类管理系统
- ✨ 标签功能
- ✨ 响应式界面设计
