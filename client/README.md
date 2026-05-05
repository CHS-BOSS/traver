# 游点红前端

基于 React + Vite + Tailwind CSS 构建的红色研学小程序前端。

## 技术栈

- React 18
- Vite 5
- React Router 6
- Tailwind CSS 3
- Axios

## 安装依赖

```bash
cd client
npm install
```

## 启动开发服务器

```bash
npm run dev
```

前端将在 http://localhost:5173 运行，并自动代理 API 请求到后端服务器。

## 构建生产版本

```bash
npm run build
```

## 项目结构

```
client/
├── index.html              # HTML入口
├── package.json            # 项目配置
├── vite.config.js          # Vite配置
├── tailwind.config.js      # Tailwind配置
├── postcss.config.js       # PostCSS配置
└── src/
    ├── main.jsx            # React入口
    ├── App.jsx             # 主应用组件
    ├── index.css           # 全局样式
    ├── services/
    │   └── api.js          # API服务
    └── pages/
        ├── Splash.jsx      # 启动页
        ├── Login.jsx       # 登录页
        ├── Register.jsx    # 注册页
        ├── Home.jsx        # 首页
        ├── RouteDetail.jsx # 路线详情
        ├── CharacterSelect.jsx # 角色选择
        ├── TaskCenter.jsx  # 任务中心
        ├── Profile.jsx      # 个人中心
        └── Completion.jsx   # 完成页面
```

## 页面功能

### 启动页 (Splash)
- 显示Logo和加载动画
- 2秒后自动跳转

### 登录页 (Login)
- 用户名密码输入
- 表单验证
- JWT Token存储

### 注册页 (Register)
- 用户名密码确认密码输入
- 密码一致性验证

### 首页 (Home)
- 路线列表展示
- 热门推荐
- 底部导航栏

### 路线详情 (RouteDetail)
- 路线信息展示
- 角色预览
- 开始研学按钮

### 角色选择 (CharacterSelect)
- 角色列表
- 角色选中状态
- 确认选择

### 任务中心 (TaskCenter)
- 当前任务展示
- 问答答题功能
- 进度跟踪
- 下一站导航

### 个人中心 (Profile)
- 用户信息展示
- 积分显示
- 勋章墙
- 退出登录

### 完成页面 (Completion)
- 研学证书展示
- 获得成就
- 分享保存按钮
