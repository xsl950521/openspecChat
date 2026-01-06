## Context
当前项目是一个 Vue 3 + Vite 的移动端 Web 应用，已经针对移动端进行了优化（响应式布局、触控友好的 UI 等）。需要将其打包为 Android 原生应用，以便用户可以通过应用商店安装使用。

## Goals / Non-Goals

### Goals
- 将 Vue 3 Web 应用打包为 Android APK
- 保持现有 Web 功能完全可用
- 提供简单的构建和打包流程
- 支持 Android 原生特性（如应用图标、启动画面、全屏显示）

### Non-Goals
- 不在此阶段实现 iOS 平台支持（可后续扩展）
- 不实现需要原生 API 的复杂功能（如推送通知、相机访问等，可后续添加）
- 不修改现有 Web 应用的核心功能

## Decisions

### Decision: 使用 Capacitor 作为打包框架
**Rationale**:
- Capacitor 是 Ionic 团队维护的现代跨平台框架，与 Vue 3 和 Vite 集成良好
- 支持 TypeScript，与项目技术栈匹配
- 维护活跃，文档完善
- 可以轻松扩展以支持 iOS 平台
- 提供原生 API 访问能力（虽然当前不需要，但为未来扩展预留空间）

**Alternatives considered**:
- **Cordova**: 较老的框架，维护不如 Capacitor 活跃，与 Vite 集成需要额外配置
- **直接使用 WebView**: 需要手动创建 Android 项目，维护成本高
- **React Native / Flutter**: 需要重写整个前端，不符合最小化变更原则

### Decision: 使用 Capacitor CLI 管理 Android 项目
**Rationale**:
- Capacitor CLI 提供标准化的项目结构和管理命令
- 自动生成 Android 项目配置
- 简化构建和同步流程

### Decision: 保持现有 Vite 构建配置
**Rationale**:
- 现有 Vite 配置已经满足 Web 构建需求
- Capacitor 可以直接使用 Vite 构建输出
- 无需大幅修改构建流程

## Risks / Trade-offs

### Risks
- **WebView 兼容性**: 某些 Web API 在 Android WebView 中可能表现不同
  - **Mitigation**: 在 Android 设备上进行充分测试，必要时添加兼容性处理

- **性能**: WebView 性能可能不如纯原生应用
  - **Mitigation**: 当前应用功能相对简单，性能影响应该可接受；如后续需要，可以优化关键路径

- **构建复杂度**: 增加 Android 构建步骤
  - **Mitigation**: 提供清晰的构建文档和脚本

### Trade-offs
- 选择 Capacitor 而非纯原生开发：牺牲一些原生性能，但大幅降低开发和维护成本
- 保持 Web 架构：便于后续跨平台扩展，但需要确保 WebView 兼容性

## Migration Plan

### Phase 1: 集成 Capacitor
1. 安装 Capacitor 核心和 Android 平台依赖
2. 初始化 Capacitor 配置
3. 添加 Android 平台

### Phase 2: 配置 Android 项目
1. 配置应用基本信息（名称、包名、版本等）
2. 添加应用图标和启动画面
3. 配置权限和 AndroidManifest.xml

### Phase 3: 构建和测试
1. 构建 Web 应用
2. 同步到 Android 项目
3. 在 Android 设备或模拟器上测试

### Phase 4: 打包和分发
1. 配置签名密钥（用于发布版本）
2. 生成 APK 或 AAB 文件
3. 提供构建文档

## Open Questions
- 是否需要配置应用签名？（建议在实现阶段配置，用于发布版本）
- 是否需要支持深色模式？（当前 Web 应用未实现，可后续添加）

