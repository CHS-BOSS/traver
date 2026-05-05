# 🚀 Vercel 部署指南

本项目有三种部署方式，推荐从方案一开始。

---

## 📦 方案一：部署纯 HTML 版本（最简单，无需后端）

这个版本使用 `localStorage` 存储数据，不需要后端服务，部署最简单。

### 1. 准备代码

确保根目录下的 `index.html` 存在（已经有了）。

### 2. 推送到 GitHub

```bash
# 初始化 git（如果还没有）
git init
git add .
git commit -m "Initial commit"

# 添加远程仓库（需要在 GitHub 创建仓库）
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

### 3. 在 Vercel 部署

1. 访问 [vercel.com](https://vercel.com) 并登录
2. 点击 **"Add New..."** → **"Project"**
3. 导入你的 GitHub 仓库
4. **配置项目设置：**
   - **Project Name:** 填写项目名称（如 `red-tour-app`）
   - **Framework Preset:** 选择 `Other`
   - **Root Directory:** 留空（默认根目录）
   - **Build Command:** 留空
   - **Output Directory:** 留空
5. 点击 **"Deploy"** 按钮

✅ 完成！你的应用将在类似 `https://red-tour-app.vercel.app` 的地址上线。

---

## 🚀 方案二：部署 React 前端 + 后端（更完整）

这个方案需要分别部署前端和后端。

### 第一步：部署后端到其他平台（Vercel 不适合长期运行 SQLite 后端）

**推荐平台：**
- [Render](https://render.com)
- [Railway](https://railway.app)
- [Fly.io](https://fly.io)

**以 Render 为例：**

1. 访问 [render.com](https://render.com) 注册登录
2. 点击 **"New"** → **"Web Service"**
3. 连接你的 GitHub 仓库
4. 配置：
   - **Name:** `red-tour-server`
   - **Root Directory:** `server`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. 点击 **"Create Web Service"**
6. 部署完成后，记录你的后端 URL（如 `https://red-tour-server.onrender.com`）

### 第二步：修改前端 API 地址

编辑 `client/src/services/api.js`：

```javascript
// 将这一行：
const API_BASE_URL = '/api'

// 改为你的后端地址：
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://你的后端地址.onrender.com/api'
```

### 第三步：创建环境变量文件

在 `client/` 目录创建 `.env.production`：

```env
VITE_API_URL=https://你的后端地址.onrender.com/api
```

### 第四步：部署前端到 Vercel

1. 在 Vercel 导入你的仓库
2. 配置：
   - **Framework Preset:** `Vite`
   - **Root Directory:** `client`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. 在 **Environment Variables** 部分添加：
   - `VITE_API_URL` = `https://你的后端地址.onrender.com/api`
4. 点击 **"Deploy"**

---

## 📝 完整部署步骤详细列表

### 一、准备工作

1. ✅ **GitHub 账户** - 已有或注册一个
2. ✅ **Vercel 账户** - 使用 GitHub 登录
3. ✅ **项目代码** - 确保代码已准备好

### 二、部署纯 HTML 版本（推荐先试这个）

#### 步骤 1：创建 GitHub 仓库
1. 访问 https://github.com/new
2. **Repository name:** `red-tour-app`
3. 选择 **Public** 或 **Private**
4. 点击 **Create repository**

#### 步骤 2：推送代码到 GitHub
```bash
cd d:\旅游\red-tour-app
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/你的用户名/red-tour-app.git
git push -u origin main
```

#### 步骤 3：在 Vercel 导入项目
1. 访问 https://vercel.com/new
2. 找到你的 `red-tour-app` 仓库，点击 **Import**
3. **Configure Project:**
   - **Project Name:** `red-tour-app`（或你喜欢的名字）
   - **Framework Preset:** 选择 `Other`
   - **Root Directory:** 保持空白（使用根目录）
4. 点击 **Deploy**
5. 等待 1-2 分钟，部署完成！
6. 访问显示的 URL（如 `https://red-tour-app.vercel.app`）

### 三、部署 React 版本（高级）

#### 步骤 1：部署后端（以 Render 为例）
1. 访问 https://render.com，注册并登录
2. 点击 **New** → **Web Service**
3. 连接你的 GitHub 账户并选择仓库
4. 填写配置：
   - **Name:** `red-tour-server`
   - **Region:** 选择离你近的区域
   - **Branch:** `main`
   - **Root Directory:** `server`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `node app.js`
5. 选择 **Instance Type:** `Free`
6. 点击 **Create Web Service**
7. 等待部署完成，记录生成的 URL（如 `https://red-tour-server.onrender.com`）

#### 步骤 2：修改前端配置
编辑 `client/src/services/api.js`：
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://red-tour-server.onrender.com/api'
```

#### 步骤 3：在 Vercel 部署前端
1. 在 Vercel 中再次点击 **Add New...** → **Project**
2. 选择同一个仓库，但这次配置不同：
   - **Project Name:** `red-tour-client`
   - **Framework Preset:** `Vite`
   - **Root Directory:** `client`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. 点击 **Environment Variables** 展开
4. 添加环境变量：
   - **Name:** `VITE_API_URL`
   - **Value:** `https://red-tour-server.onrender.com/api`
5. 点击 **Deploy**

---

## ⚙️ 需要修改的文件总结

### 如果部署纯 HTML 版本：
- ✅ 无需修改任何文件，直接部署根目录

### 如果部署 React 版本：
- `client/src/services/api.js` - 修改 API_BASE_URL
- 添加 `client/.env.production`（可选）
- 添加环境变量到 Vercel

---

## 🎯 推荐部署路径

1. **先试方案一**（纯 HTML 版本）- 5 分钟搞定
2. **测试没问题后**，再考虑方案二
3. **微信小程序**需要在微信开发者工具中单独配置

---

## 🔧 常见问题

### Q: SQLite 在 Vercel 上可以用吗？
A: 不建议。Vercel 是 Serverless 环境，SQLite 文件存储不可靠。建议使用 Render 或 Railway 部署后端。

### Q: 如何自定义域名？
A: 在 Vercel 项目设置 → **Domains** 中添加你的域名。

### Q: 部署后数据会丢失吗？
A: 
- 纯 HTML 版本：数据存在 `localStorage`，清理浏览器数据会丢失
- 全栈版本：数据存在后端数据库，不会丢失

---

## 📱 关于微信小程序

微信小程序无法部署到 Vercel，需要：
1. 在微信开发者工具中打开 `miniprogram` 目录
2. 修改 `miniprogram/utils/api.js` 中的 API 地址
3. 上传代码到微信公众平台
4. 提交审核发布

---

祝你部署顺利！🎉
