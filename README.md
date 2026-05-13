# 取外卖抽签 — 部署说明

## 部署到 Railway（免费，5分钟搞定）

### 第一步：把代码上传到 GitHub

1. 打开 [github.com](https://github.com)，点右上角 **+** → **New repository**
2. 仓库名填 `lottery-app`，设为 **Public**，点 **Create repository**
3. 打开电脑上的终端（Win: 右键桌面→Git Bash），进入项目目录：

   ```bash
   cd "D:/桌面/一些更没用的东西/VS code/新建文件夹/lottery-app"
   ```

4. 依次运行：

   ```bash
   git init
   git add .
   git commit -m "init"
   git branch -M main
   git remote add origin https://github.com/你的用户名/lottery-app.git
   git push -u origin main
   ```

---

### 第二步：在 Railway 部署

1. 打开 [railway.app](https://railway.app)，用 GitHub 账号登录
2. 点 **New Project** → **Deploy from GitHub repo** → 选 `lottery-app`
3. Railway 会自动检测 Node.js，点 **Deploy** 即可
4. 部署完成后，点 **Settings** → **Networking** → **Generate Domain**，就会得到一个 `xxx.up.railway.app` 的链接

把这个链接发给同事，所有人访问同一个地址，数据实时共享！

---

## 本地测试

```bash
cd lottery-app
npm install
npm start
```

打开浏览器访问 http://localhost:3000

---

## 功能说明

- **名单管理**：添加/删除参与者，数据持久化保存
- **随机抽签**：动画滚动，结果完全随机
- **被选中次数**：每次抽签后自动累计，所有人共享
- **抽签历史**：保留最近 50 条记录，标注是第几次中签
