# 游点红后端服务

基于 Node.js + Express + SQLite 构建的后端API服务。

## 安装依赖

```bash
cd server
npm install
```

## 初始化数据

```bash
node init-data.js
```

## 启动服务

```bash
npm start
```

开发模式（自动重启）：
```bash
npm run dev
```

## API接口

### 认证接口

#### 注册
- POST `/api/auth/register`
- Body: `{ "username": "用户名", "password": "密码" }`

#### 登录
- POST `/api/auth/login`
- Body: `{ "username": "用户名", "password": "密码" }`
- 返回: `{ "token": "JWT令牌", "user": { "id": 1, "username": "用户名" } }`

### 用户数据接口

#### 获取用户数据
- GET `/api/user/data`
- Headers: `Authorization: Bearer <token>`

#### 更新用户数据
- PUT `/api/user/data`
- Headers: `Authorization: Bearer <token>`
- Body: 用户数据对象

#### 添加积分
- POST `/api/user/points/add`
- Headers: `Authorization: Bearer <token>`
- Body: `{ "amount": 50 }`

### 路线接口

#### 获取所有路线
- GET `/api/routes`

#### 获取单条路线
- GET `/api/routes/:id`

#### 完成路线（增加完成人数）
- POST `/api/routes/:id/complete`

## 项目结构

```
server/
├── app.js           # 主应用入口
├── database.js      # 数据库配置
├── init-data.js     # 初始化数据脚本
├── package.json     # 项目配置
├── .env             # 环境变量
└── routes/
    ├── auth.js      # 认证路由
    ├── user.js      # 用户路由
    └── routes.js    # 路线路由
```
