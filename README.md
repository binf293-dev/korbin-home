# Korbin 的小站 🐛

给 Korbin 的第一个 Altare 应用：个人导航页 + 北京时间 + 距离 17:00 选号 / 21:33 开奖 / 21:40 核对的倒计时。零依赖 Node.js，不用装任何包。

## 怎么部署到 Altare

1. 先在 Altare 控制台完成手机验证（Link Mobile Device），免费托管才解锁。
2. 在 GitHub 新建一个仓库（比如 `korbin-home`），把这个文件夹里的文件上传到仓库根目录：`server.js`、`package.json`、`Procfile`、`README.md`。注意文件要在根目录，不要多套一层文件夹。
3. 回 Altare 控制台 → 应用 → 创建应用 → 选 GitHub repository → Connect GitHub，选中这个仓库。
4. Build and run 一般会自动识别 Node.js，启动命令 `npm start`；对不上就手动选 Node.js、启动命令填 `npm start`。
5. 选地区和大小（最小的就够），创建后自动部署，几分钟后会给一个 `xxx.go.altare.global` 的网址，手机电脑都能打开。
6. 健康检查路径可以填 `/health`。

## 改链接

链接都在 `server.js` 顶部的 `links` 列表里，加一行照着改名字和网址，推送到 GitHub 后 Altare 会自动重新部署。或者直接喊毛毛虫改好再给你。
