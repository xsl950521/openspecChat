# Change: 将应用发布到 Android 平台

## Why
当前应用是一个面向移动端的 Vue 3 Web 应用，但仅能在浏览器中访问。为了提供更好的用户体验和原生应用体验（如应用图标、全屏显示、系统通知等），需要将应用打包为 Android 原生应用，使其可以通过 Google Play 商店分发或在 Android 设备上直接安装。

## What Changes
- 集成 Capacitor 框架，将 Vue 3 Web 应用打包为 Android 原生应用
- 配置 Android 项目结构（应用名称、包名、图标、启动画面等）
- 添加 Android 平台特定的构建脚本和配置
- 确保现有 Web 功能在 Android WebView 环境中正常运行
- 提供 Android APK 构建和打包流程

## Impact
- Affected specs: `mobile-frontend`
- Affected code: 预计添加 `capacitor.config.ts` 配置文件，新增 `android/` 目录（Android 项目），更新 `package.json` 添加 Capacitor 相关依赖和脚本，可能需要调整 `vite.config.ts` 以适配 Capacitor 构建需求。

