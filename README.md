<p align="center">
  <img src="icons/icon.svg" width="96" height="96" alt="Spark 2300">
</p>

<h1 align="center">Spark 2300 核心词汇</h1>

<p align="center">
  高考英语核心词汇 · 15 天 30 组 · 1320 词 · 离线点读学习
</p>

<p align="center">
  <a href="https://plutoaxz.github.io/Spark2300/">在线使用</a> ·
  <a href="https://github.com/Plutoaxz/Spark2300/releases/latest">下载 APK</a> ·
  <a href="https://github.com/Plutoaxz/Spark2300/issues">反馈问题</a>
</p>

---

## 项目内容

Spark 2300 是一个面向高考英语词汇学习的静态 Web 应用，提供单词点读、全库搜索、生词本、已掌握进度、听音选词小测和词表导出。

内容覆盖《Spark 2300 / 一定要背的高考2300核心词汇》Day 1–15，共 30 组。

| 项目 | 数量 |
|---|---:|
| Day | 15 天 |
| Group | 30 组 |
| 唯一词头 | 1320 个 |
| 词条 | 1355 条 |
| 多读音拆条 | 35 个词头，拆为 70 条 |
| 音频 | 30 个，随应用离线提供 |

## 功能

- 单词逐词播放，支持连播、循环和 0.75× / 1.0× / 1.25× 倍速
- 完整释义、搭配、标准词性和音标
- 首页 Day 1–15 看板
- 全库英汉搜索
- 已掌握标记与学习进度
- 收藏 / 生词本
- 听音选词小测
- CSV / Anki TSV 导出
- PWA 离线安装
- Android 离线 APK

## 使用方式

### 在线使用

```text
https://plutoaxz.github.io/Spark2300/
```

### 安装 Android APK

```text
https://github.com/Plutoaxz/Spark2300/releases/latest
```

APK 已包含页面、词库和 30 个音频，安装后可离线使用。

### 本地运行

在项目目录下启动静态服务器：

```bash
python3 -m http.server 8001
```

然后打开：

```text
http://127.0.0.1:8001/
```

## 目录结构

```text
.
├── index.html
├── data.js
├── app.js
├── styles.css
├── sw.js
├── manifest.webmanifest
├── icons/
├── audio/
└── tools/
```

`tools/` 是开发和自检脚本，不影响页面运行。

## 数据说明

- Day 1 的旧照片有裁切，缺失部分按可见内容录入，不猜、不补拍。
- 多读音以书页和音频实际读音为准：能明确区分的词拆为 ①/②；音频只读一次或读音相同但义项相同的词合并。
- 学习进度和收藏保存在当前浏览器或当前 APK 的本机存储中，不跨设备同步。
- PWA 与 APK 是独立应用，学习进度分别保存，不会自动互通。
- CSV / Anki 导出在 PWA 中使用；APK 主要用于离线点读学习。
- 本项目仅用于个人学习与教学交流；《Spark 2300》原书文字、音频及相关内容的版权归原权利人所有，请勿用于商业分发。

## 更新内容

- 修正 Day 14 Group 1 等处的音频定位问题。
- 进入组页时自动定位到第一个未掌握词。
- 改进音频加载和 Audio Range 支持。
- 提供完整离线 APK。

## 技术栈

- 原生 HTML / CSS / JavaScript
- Service Worker + Web App Manifest
- Android WebView APK 封装
- 无后端、无数据库、无外部依赖
