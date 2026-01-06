## Context
项目当前没有版本控制，需要建立 Git 仓库并推送到 GitHub 进行代码管理和协作。

## Goals / Non-Goals

### Goals
- 初始化 Git 仓库
- 配置合适的 .gitignore 规则
- 创建初始提交
- 设置 GitHub 远程仓库并推送代码

### Non-Goals
- 不在此阶段设置分支保护规则（可在 GitHub 仓库设置中配置）
- 不配置 CI/CD（可后续添加）
- 不设置提交钩子（可后续添加）

## Decisions

### Decision: 使用标准的 .gitignore 模板
**Rationale**:
- 项目包含 Node.js、Vue、TypeScript 和 Android 代码
- 需要排除 `node_modules/`、`dist/`、Android 构建产物等
- 使用标准模板确保常见文件类型被正确忽略

### Decision: 创建初始提交包含所有项目文件
**Rationale**:
- 项目已经开发到一定阶段，包含完整的功能
- 初始提交应该包含所有源代码和配置文件
- 排除构建产物和依赖目录

### Decision: 使用 GitHub 作为代码托管平台
**Rationale**:
- GitHub 是最流行的代码托管平台
- 提供良好的协作和代码审查功能
- 与 OpenSpec 工作流程兼容

## Risks / Trade-offs

### Risks
- **敏感信息泄露**: 可能意外提交包含敏感信息的文件（如密钥、密码）
  - **Mitigation**: 仔细配置 .gitignore，确保排除敏感文件；在提交前检查文件内容

- **大文件提交**: 可能提交大文件导致仓库体积过大
  - **Mitigation**: .gitignore 已配置排除构建产物和依赖目录

### Trade-offs
- 提交所有源代码 vs 仅提交必要文件：选择提交所有源代码，便于完整追踪项目历史

## Migration Plan

### Phase 1: 准备 Git 配置
1. 创建根目录 `.gitignore` 文件
2. 初始化 Git 仓库

### Phase 2: 创建初始提交
1. 添加所有文件到暂存区
2. 创建初始提交

### Phase 3: 配置 GitHub
1. 在 GitHub 上创建新仓库（需要用户手动操作）
2. 添加远程仓库
3. 推送代码到 GitHub

## Open Questions
- GitHub 仓库名称是什么？（需要用户提供）
- 是否需要创建 LICENSE 文件？（建议添加，但不在本次变更中）
- 是否需要创建 .github 工作流文件？（可后续添加）

