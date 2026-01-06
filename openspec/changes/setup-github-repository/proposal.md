# Change: 设置 GitHub 仓库并提交项目代码

## Why
当前项目尚未进行版本控制，代码变更无法追踪，也无法进行协作开发。通过初始化 Git 仓库、配置 .gitignore、创建初始提交并推送到 GitHub，可以建立版本控制基础，便于代码管理、协作和备份。

## What Changes
- 初始化 Git 仓库
- 创建根目录 `.gitignore` 文件，排除不需要版本控制的文件（如 `node_modules/`、`dist/`、构建产物等）
- 创建初始提交，包含所有项目文件
- 配置 GitHub 远程仓库
- 推送代码到 GitHub

## Impact
- Affected specs: 无（基础设施变更）
- Affected code: 新增 `.gitignore` 文件，初始化 `.git/` 目录，添加 GitHub 远程仓库配置。

