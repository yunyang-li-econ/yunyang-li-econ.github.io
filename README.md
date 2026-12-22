# 李云阳的中文学术主页

解压后双击 index.html 即可浏览。样式、脚本、头像和简历使用相对路径，请保留它们与首页的相对位置。站内内容不需要联网加载，期刊原文链接需联网。

## 发布到 GitHub Pages

1. 在自己的 GitHub 账号中新建名为「用户名.github.io」的仓库，将“用户名”替换为实际账号。已有个人主页时，请先备份，避免覆盖。
2. 把压缩包内的 index.html、style.css、nav.js、landscape.svg 和 cv.pdf 放在仓库根目录，确保首页外面没有多套一层文件夹。无需上传说明文件。
3. 进入仓库的 Settings，选择 Pages。在 Build and deployment 下选择 Deploy from a branch，选 main 分支及 /(root) 目录，保存。
4. 部署完成后，从 Pages 页面打开站点，检查邮件链接、论文题名、报告和简历。GitHub Pages 可能会将所有页面及文件公开，请在上传前确认希望公开的内容。

官方帮助见 https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 日常修改

- 用文本编辑器打开 index.html，直接搜索当前题名或栏目名称。新增工作论文可复制同一栏目下一个完整的 li 元素，更新 id、题名、简介和合作者。每个 id 仅用一次。
- 替换照片时，把自己的照片保存为 portrait.jpg 放在首页旁边，把 index.html 中 img 标签的 src 改成 portrait.jpg。图标仍用原山水插图。头像默认居中裁为圆形，可在 style.css 的 .avatar 下调整 object-position。
- 直接用同名 cv.pdf 替换简历，即可同时更新在线阅读和下载。此版中文简历按主页内容摘编。论文和期刊中文名称为译名，文献引用请采用期刊原文。
- 更改邮箱时同时更新网页中的邮件地址、mailto 链接和简历。网页不使用访客追踪、外部字体或表单。
- 版式参考 https://mingsheng-zhang.github.io/ ，本站独立编写，无需安装 Jekyll。页面采用原生 HTML、CSS 和 JavaScript。
