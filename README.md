# 蓝色交友 App

一个基于 Vue 3 的移动端交友应用，支持 Android 平台。

## 技术栈

- Vue 3
- Vue Router
- Vite
- TypeScript
- Capacitor (Android 平台)

## 开发环境要求

### Web 开发
- Node.js 16+
- npm 或 yarn

### Android 开发
- Android Studio (最新版本)
- JDK 11 或更高版本
- Android SDK (通过 Android Studio 安装)

## 开发

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:5173` 运行。

## Android 构建

### 首次设置

1. 确保已安装 Android Studio 和 Android SDK
2. 安装 Capacitor 依赖（已包含在 `npm install` 中）

### 构建和同步

构建 Web 应用并同步到 Android 项目：

```bash
npm run build:android
```

或者分步执行：

```bash
npm run build
npm run cap:sync
```

### 在 Android Studio 中打开

```bash
npm run cap:open:android
```

这将在 Android Studio 中打开 Android 项目。

### 运行应用

1. 在 Android Studio 中打开项目后
2. 连接 Android 设备或启动模拟器
3. 点击运行按钮（或按 `Shift+F10`）

### 构建 APK

在 Android Studio 中：
1. 选择 `Build` > `Build Bundle(s) / APK(s)` > `Build APK(s)`
2. 构建完成后，APK 文件位于 `android/app/build/outputs/apk/debug/` 或 `release/` 目录

## 项目结构

```
.
├── android/              # Android 原生项目
├── src/                  # Vue 应用源代码
├── dist/                 # Web 构建输出
├── capacitor.config.ts  # Capacitor 配置
├── vite.config.ts       # Vite 配置
└── package.json         # 项目依赖和脚本
```

## 可用脚本

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建 Web 应用
- `npm run preview` - 预览构建结果
- `npm run build:android` - 构建并同步到 Android 项目
- `npm run cap:sync` - 同步 Web 资源到 Android 项目
- `npm run cap:open:android` - 在 Android Studio 中打开项目

## 注意事项

- 每次修改 Web 代码后，需要运行 `npm run build:android` 或 `npm run cap:sync` 来同步更改到 Android 项目
- Android 项目位于 `android/` 目录，建议不要手动修改，除非需要配置原生功能
- 应用包名：`com.openspecchat.datingapp`
- 应用名称：蓝色交友

