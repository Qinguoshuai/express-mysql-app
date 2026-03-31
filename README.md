# express-mysql-app

基于 Express + TypeScript + MySQL2 的后端服务，采用标准分层架构。

## 技术栈

- **Runtime**: Node.js
- **Framework**: Express 4.x
- **Language**: TypeScript 5.x
- **Database**: MySQL (mysql2/promise)

## 项目结构

```
src/
├── app.ts                    # 入口文件
├── db/
│   └── database.ts           # MySQL 连接池
├── routes/
│   └── user.routes.ts        # 路由层
├── controllers/
│   └── user.controller.ts    # 控制器层
├── services/
│   └── user.service.ts       # 业务逻辑层
├── middlewares/
│   └── error.middleware.ts   # 全局错误处理
└── types/
    └── user.ts               # 类型定义
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 环境变量

创建 `.env` 文件（可参考 `.env.example`）：

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=root123
DB_NAME=testdb
PORT=3000
```

### 开发模式（热重载）

```bash
npm run dev
```

### 生产构建

```bash
npm run build
npm start
```

## API 接口

| 方法   | 路径             | 说明         |
|--------|------------------|--------------|
| GET    | /health          | 健康检查     |
| GET    | /api/users       | 获取所有用户 |
| GET    | /api/users/:id   | 获取单个用户 |
| POST   | /api/users       | 创建用户     |
| DELETE | /api/users/:id   | 删除用户     |
