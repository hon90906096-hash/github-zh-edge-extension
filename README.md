# GitHub 界面中文汉化（Edge / Chromium 扩展）

GitHub 网页端简体中文汉化的 Manifest V3 未打包浏览器扩展。内容脚本自动翻译导航、按钮、标签、菜单、状态与模式选择等界面元素；代码、README 正文、文件名、提交信息、用户名、话题标签等动态内容保留原文。

## 安装方式（Edge / Chromium）

1. 下载或克隆本仓库到本地；
2. 在地址栏打开 `edge://extensions`（Chrome 为 `chrome://extensions`）；
3. 打开右下
4. 角「开发人员模式」；
5. 点击「加载解压缩的扩展」，选择包含 `manifest.json` 的目录；
6. 刷新 GitHub 页面即可生效；若仍旧版，完全退出浏览器后重开。

## 目录结构

| 路径 | 说明 |
| --- | --- |
| `manifest.json` | 扩展清单（Manifest V3） |
| `content.js` | 汉化脚本：翻译查表、正则规则、DOM 扫描与动态监听 |
| `assets/` | 打包产物与资源说明 |

## 保留原文的内容

代码块、README / 评论正文、文件名与目录名、提交 / PR 标题、用户名、编程语言名、话题标签、仓库 About 描述等属于用户或官方生成的动态内容，不做翻译。

## 说明

- 本扩展仅在本地浏览器内改写页面显示文本，不上传任何账号数据；
- 翻译表与规则集中在 `content.js`，可按需补充词条；
- 模型品牌名（如 Copilot Fusion、GPT、Claude 等）按惯例保留原文。

## 许可证

[MIT License](LICENSE)
