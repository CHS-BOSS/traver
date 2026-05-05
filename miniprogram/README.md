# 游点红 - 微信小程序

红色研学主题微信小程序，传承红色基因，追寻革命足迹。

## 项目结构

```
miniprogram/
├── app.js              # 小程序入口文件
├── app.json            # 小程序配置文件
├── app.wxss            # 全局样式
├── utils/
│   └── api.js          # API封装
└── pages/
    ├── splash/         # 启动页
    ├── login/          # 登录页
    ├── register/       # 注册页
    ├── home/           # 首页
    ├── route-detail/   # 路线详情页
    ├── character-select/ # 角色选择页
    ├── task-center/    # 任务中心页
    ├── profile/        # 个人中心页
    └── completion/     # 完成页面
```

## 功能特性

- ✅ 用户注册/登录（JWT认证）
- ✅ 路线列表展示
- ✅ 路线详情查看
- ✅ 角色选择
- ✅ 任务中心（问答答题）
- ✅ 积分系统
- ✅ 勋章系统
- ✅ 个人中心
- ✅ 研学完成证书

## 启动步骤

### 1. 启动后端服务
```bash
cd server
npm install
node init-data.js
npm start
```

### 2. 在微信开发者工具中打开项目

1. 打开微信开发者工具
2. 选择"导入项目"
3. 选择 `miniprogram` 目录
4. 配置AppID（如需发布）或使用测试号

## 页面说明

### 启动页 (splash)
- 显示Logo和加载动画
- 自动检测登录状态

### 登录页 (login)
- 用户名密码输入
- 表单验证
- JWT Token存储

### 注册页 (register)
- 用户名密码确认密码输入
- 密码一致性验证

### 首页 (home)
- 路线列表展示
- 热门推荐
- 底部导航栏

### 路线详情 (route-detail)
- 路线信息展示
- 角色预览
- 开始研学按钮

### 角色选择 (character-select)
- 角色列表
- 角色选中状态
- 确认选择

### 任务中心 (task-center)
- 当前任务展示
- 问答答题功能
- 进度跟踪
- 下一站导航

### 个人中心 (profile)
- 用户信息展示
- 积分显示
- 勋章墙
- 退出登录

### 完成页面 (completion)
- 研学证书展示
- 获得成就
- 分享保存按钮

## 技术栈

- 微信小程序原生框架
- ES6+ JavaScript
- WXML + WXSS

## API接口

小程序通过 `utils/api.js` 调用后端API：

| 接口 | 方法 | 说明 |
|------|------|------|
| `/api/auth/register` | POST | 用户注册 |
| `/api/auth/login` | POST | 用户登录 |
| `/api/user/data` | GET | 获取用户数据 |
| `/api/user/data` | PUT | 更新用户数据 |
| `/api/user/points/add` | POST | 添加积分 |
| `/api/routes` | GET | 获取所有路线 |
| `/api/routes/:id` | GET | 获取单条路线 |
| `/api/routes/:id/complete` | POST | 完成路线 |
