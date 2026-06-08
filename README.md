# TEMU Big-Bag Scanner 部署指南

## 项目说明

这是一个钉钉H5扫码应用，用于Mions出库时装车big-bag的记录和追溯。

## 项目结构

```
temu-scanner-deploy/
  server.js          # 后端代理（Node.js）
  package.json       # 依赖配置
  public/
    index.html       # H5扫码页面（前端）
```

## 部署前准备

你需要拿到以下3个值（从钉钉开放平台获取）：

1. **CorpID** - 钉钉企业ID
2. **AppKey** - 微应用AppKey
3. **AppSecret** - 微应用AppSecret

### 如何获取这3个值

#### 步骤1：获取 CorpID

1. 用**企业管理员**账号登录 [钉钉管理后台](https://oa.dingtalk.com)
2. 点击右上角 **"企业信息"** 或 **"我的企业"**
3. 找到 **CorpID**（一串字母数字组合），复制保存

#### 步骤2：创建H5微应用并获取 AppKey / AppSecret

1. 打开 [钉钉开放平台](https://open.dingtalk.com)（用同一个管理员账号登录）
2. 点击左侧 **"应用开发"** → **"企业内部开发"** → **"H5微应用"**
3. 点击右上角 **"创建应用"**
4. 填写应用信息：
   - 应用名称：`TEMU Big-Bag Scanner`
   - 应用描述：`Mions出库装车扫码记录工具`
   - 开发方式：选择 **"企业自主开发"**
5. 创建成功后，进入应用详情页
6. 在 **"凭证与基础信息"** 区域，复制：
   - **AppKey**
   - **AppSecret**

#### 步骤3：配置应用权限

在应用详情页：

1. 点击左侧 **"权限管理"**
2. 搜索并开启以下权限：
   - `个人手机号信息`（用于获取操作员信息）
   - `通讯录个人信息读取权限`（用于获取用户名）
3. 点击 **"批量申请"**

## 部署方式（三选一）

---

### 方案A：Vercel 部署（推荐，免费）

Vercel是一个免费的云部署平台，支持Node.js，自动HTTPS，全球CDN加速。

#### 准备工作

1. 注册一个 [GitHub](https://github.com) 账号（如果还没有）
2. 注册一个 [Vercel](https://vercel.com) 账号（用GitHub账号直接登录）

#### 部署步骤

1. 在GitHub上创建一个新仓库（Repository），名字叫 `temu-scanner`
2. 把本项目的所有文件（server.js、package.json、public文件夹）上传到这个仓库
   - 点击 "Add file" → "Upload files"
   - 选择本项目的所有文件上传
3. 打开 [Vercel Dashboard](https://vercel.com/dashboard)
4. 点击 **"Add New..."** → **"Project"**
5. 找到你刚才创建的 `temu-scanner` 仓库，点击 **"Import"**
6. 在配置页面：
   - Framework Preset: 选择 **"Other"**
   - Root Directory: 保持默认 `./`
   - Build Command: 留空
   - Output Directory: 留空
   - Install Command: `npm install`
7. 点击 **"Environment Variables"** 展开，添加两个环境变量：
   - `DINGTALK_APP_KEY` = 你的AppKey
   - `DINGTALK_APP_SECRET` = 你的AppSecret
8. 点击 **"Deploy"**
9. 等待1-2分钟，部署完成后会显示一个URL，比如 `https://temu-scanner-xxx.vercel.app`
   - 这个URL就是你的H5应用地址，复制保存

#### 验证部署

1. 浏览器访问 `https://temu-scanner-xxx.vercel.app/api/health`
2. 如果返回 `{"status":"ok"}`，说明部署成功

---

### 方案B：Render 部署（免费，更简单）

Render是另一个免费的云部署平台，操作比Vercel更简单。

1. 注册 [Render](https://render.com) 账号（用GitHub登录）
2. 点击 **"New"** → **"Web Service"**
3. 连接你的GitHub仓库 `temu-scanner`
4. 配置：
   - Name: `temu-scanner`
   - Runtime: `Node`
   - Build Command: `npm install`
   - Start Command: `node server.js`
   - Plan: 选择 **"Free"**
5. 在 **"Environment Variables"** 中添加：
   - `DINGTALK_APP_KEY` = 你的AppKey
   - `DINGTALK_APP_SECRET` = 你的AppSecret
6. 点击 **"Create Web Service"**
7. 等待部署完成，获取URL

---

### 方案C：找外包/自由职业者（最省心）

如果你不想自己折腾部署，可以：

1. 把本项目打包成zip（见下方"导出项目"）
2. 在 [猪八戒](https://www.zbj.com)、[Upwork](https://www.upwork.com) 或 [Freelancer](https://www.freelancer.com) 上找Node.js开发者
3. 需求描述："帮忙部署一个Node.js应用到Vercel，已有完整代码"
4. 费用：通常 200-500 元人民币，1小时内搞定

---

## 部署完成后：钉钉开放平台配置

拿到部署后的URL（比如 `https://temu-scanner-xxx.vercel.app`）后，回到钉钉开放平台：

### 配置应用首页地址

1. 进入你的应用详情页
2. 点击左侧 **"应用功能"** → **"H5微应用"**
3. 填写：
   - **应用首页地址**：`https://temu-scanner-xxx.vercel.app/index.html`
   - **PC端首页地址**（可选）：同上
4. 点击 **"保存"**

### 配置JSAPI安全域名

1. 点击左侧 **"安全中心"** → **"JSAPI安全域名"**
2. 点击 **"添加"**
3. 输入你的域名，比如 `temu-scanner-xxx.vercel.app`（不要加https://）
4. 点击 **"确认"**

### 配置应用可见范围

1. 点击左侧 **"版本管理与发布"**
2. 点击 **"发布"**
3. 设置 **"可见范围"**：选择需要使用这个应用的部门或人员
4. 点击 **"保存并发布"**

---

## 最终回填前端代码

部署完成后，还需要把 **CorpID** 填进前端代码：

1. 打开 `public/index.html`
2. 搜索 `YOUR_CORP_ID`
3. 替换为你的真实CorpID
4. 重新部署（Vercel会自动重新部署）

或者，你也可以在Vercel的Environment Variables中添加 `DINGTALK_CORP_ID`，然后修改server.js从环境变量读取并注入到前端。

---

## 测试使用

1. 打开钉钉手机App
2. 进入 **"工作台"**
3. 找到 **"TEMU Big-Bag Scanner"** 应用图标
4. 点击进入，开始扫码测试

---

## 常见问题

### Q: 页面打开后显示空白？
A: 检查浏览器控制台（F12）是否有JS错误。常见原因是CorpID填错了。

### Q: 扫码后显示"Save failed"？
A: 检查后端代理是否正常运行。访问 `https://你的域名/api/health` 看是否返回ok。

### Q: 钉钉JSAPI报错？
A: 检查JSAPI安全域名是否配置正确，以及是否使用了HTTPS。

### Q: 应用在工作台看不到？
A: 检查应用可见范围是否包含了你所在的部门。
