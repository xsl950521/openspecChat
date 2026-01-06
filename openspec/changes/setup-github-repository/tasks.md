## 1. 准备 Git 配置
- [ ] 1.1 创建根目录 `.gitignore` 文件，包含以下规则：
  - Node.js 相关：`node_modules/`、`npm-debug.log*`、`yarn-debug.log*`、`yarn-error.log*`、`package-lock.json`（可选，建议保留）
  - 构建输出：`dist/`、`build/`
  - IDE 配置：`.vscode/`、`.idea/`（部分）
  - 系统文件：`.DS_Store`、`Thumbs.db`
  - 环境变量：`.env`、`.env.local`、`.env.*.local`
  - Android 构建产物：`*.apk`、`*.aab`、`android/app/build/`、`android/.gradle/`
  - 其他：`*.log`、临时文件等

## 2. 初始化 Git 仓库
- [ ] 2.1 运行 `git init` 初始化仓库
- [ ] 2.2 配置 Git 用户信息（如果尚未配置）
- [ ] 2.3 验证 `.gitignore` 规则生效

## 3. 创建初始提交
- [ ] 3.1 运行 `git add .` 添加所有文件到暂存区
- [ ] 3.2 运行 `git status` 验证要提交的文件列表（确保不包含应忽略的文件）
- [ ] 3.3 创建初始提交：`git commit -m "Initial commit: Vue 3 mobile dating app with Android support"`

## 4. 配置 GitHub 远程仓库
- [ ] 4.1 在 GitHub 上创建新仓库（需要用户手动操作或提供仓库 URL）
- [ ] 4.2 添加远程仓库：`git remote add origin <repository-url>`
- [ ] 4.3 验证远程仓库配置：`git remote -v`

## 5. 推送到 GitHub
- [ ] 5.1 推送代码到 GitHub：`git push -u origin main` 或 `git push -u origin master`（取决于默认分支名）
- [ ] 5.2 验证代码已成功推送到 GitHub

## 6. 文档更新（可选）
- [ ] 6.1 更新 README.md，添加 GitHub 仓库链接（如果用户提供）
- [ ] 6.2 添加贡献指南或代码规范说明（可选）

