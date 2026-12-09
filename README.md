# 马可欣 · 个人主页

基于简历内容制作的单页个人网站，适合直接发布到 GitHub Pages。使用原生 HTML、CSS、JavaScript，不需要安装依赖或构建。

## 本地预览

在此目录运行：

```bash
python3 -m http.server 8000
```

然后打开 <http://localhost:8000>。

## 发布到 GitHub Pages

1. 在 GitHub 新建公开仓库，名称为 **`makexine.github.io`**。
2. 将 `index.html`、`styles.css`、`script.js` 等文件上传到仓库根目录，提交到 `main` 分支。
3. 打开仓库 **Settings → Pages**，在 **Build and deployment** 选择 **Deploy from a branch**，分支选 `main`，目录选 `/ (root)`，保存。
4. 等待部署完成，访问 **<https://makexine.github.io/>**。

如果使用其他仓库名，访问地址通常为 `https://makexine.github.io/仓库名/`；本网站资源路径为相对路径，两种方式都能正常加载。

## 修改内容

- 个人介绍、论文列表、经历和外部链接：编辑 `index.html`。
- 项目演示式详情页：DQMA 在 `dqma.html`、SQEMem 在 `sqemem.html`、DUNE 在 `dune.html`、MinScene 在 `minscene.html`、CLEAR 在 `clear.html`、DocChecker 在 `docchecker.html`；京东零售智能零售部实习详情在 `jd-retail.html`；详情样式见 `detail.css`，翻页导航见 `presentation.css` / `presentation.js`。
- 详情页论文图片保存在 `ACL_CDRs/picture/`。
- 颜色、排版和移动端布局：编辑 `styles.css`。
- 页脚年份：由 `script.js` 自动更新。

网站默认只展示 GitHub 主页及公开论文/项目链接，不展示简历中的邮箱和手机号。上线前请再核对论文发表状态、个人经历措辞以及每个链接是否符合公开要求。
