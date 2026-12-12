# assets

本目录用于存放扩展打包产物与资源文件。

## 打包方式

将扩展根目录（`manifest.json`、`content.js` 所在目录）整体压缩为 `.zip`，解压后保持文件位于同一层级，即可作为未打包扩展加载，或作为发布附件分发。

```
github-zh-edge-extension/
├─ manifest.json
├─ content.js
├─ README.md
├─ LICENSE
└─ assets/
```

> 当前源码以仓库内文件形式分发；浏览器加载扩展时请选择含 `manifest.json` 的目录，而非压缩包本身。
