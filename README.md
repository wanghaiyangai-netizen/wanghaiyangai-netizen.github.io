# 个人作品网页与工作流展示站（静态版）

本目录为可直接部署的纯静态站点，支持零费用托管在 **GitHub Pages**、**Cloudflare Pages** 或 **Vercel**。

## 部署到 GitHub Pages（支持网页端直接上传作品与工作流）
1. 在 GitHub 创建一个公开仓库（如 `portfolio` 或 `<你的用户名>.github.io`）。
2. 将本目录所有文件推送到仓库根目录（保留 `.nojekyll` 与 `index.html`）。
3. 打开仓库 **Settings → Pages**，在 **Build and deployment** 中选择 **Deploy from a branch**，分支选 `main`、目录选 `/ (root)` 并保存。
4. 访问生成的 `https://<你的用户名>.github.io/...` 链接即可放入简历。
5. 需要在线新增作品或工作流时，点击页面底部的 **「管理员解锁」**，填入仓库与 Fine-grained Token（仅需该仓库 `Contents: Read and write` 权限）即可像本地一样直接上传保存。
