## 1. 规格与设计
- [x] 1.1 在 `mobile-frontend` 能力中恢复原有的界面样式相关 MODIFIED requirements（撤回色调调亮、尺寸统一等修改）
- [x] 1.2 明确需要保留的改进（如平滑滑动功能）和需要撤回的修改

## 2. 前端实现（在后续 /openspec-apply 阶段完成）
- [x] 2.1 回滚 `styles.css` 中的色调修改（恢复原有背景渐变、卡片背景、颜色变量等）
- [x] 2.2 移除统一的尺寸变量系统，恢复各组件原有的内联尺寸值
- [x] 2.3 回滚 `BottomNav.vue` 的宽度调整（从 `440px` 恢复为 `480px`）
- [x] 2.4 回滚所有按钮的点击动效（从 `scale(0.96)` 恢复为 `scale(0.99)` 或 `scale(0.98)`）
- [x] 2.5 回滚所有卡片和交互元素的点击动效（恢复原有的较轻微动效）
- [x] 2.6 回滚各页面组件中的样式修改（Login.vue, Register.vue, Profile.vue, Home.vue, ChatDetail.vue, UserDetail.vue, Nearby.vue, Chat.vue 等）
- [x] 2.7 保留平滑滑动功能（`scroll-behavior: smooth`）和滚动条样式（如需要）

## 3. 测试与验收
- [x] 3.1 按 spec 场景手动验证界面已恢复到变更前的样式（色调、尺寸、动效等）
- [x] 3.2 验证所有页面功能正常（登录、注册、聊天、附近等）
- [x] 3.3 验证保留的改进功能（平滑滑动）正常工作

