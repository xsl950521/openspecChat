## 1. 规格与设计
- [x] 1.1 为 `nearby` 能力补充展示模式持久化相关 MODIFIED requirements

## 2. 前端实现（在后续 /openspec-apply 阶段完成）
- [x] 2.1 在 `Nearby.vue` 的 `setViewMode` 函数中添加逻辑，将选择的展示模式保存到 `localStorage`（使用键名如 `nearby-view-mode`）
- [x] 2.2 在 `Nearby.vue` 组件挂载时（`onMounted`），从 `localStorage` 读取保存的展示模式，如存在则设置为 `viewMode` 的初始值
- [x] 2.3 确保在读取 `localStorage` 时进行有效性验证（仅接受 `"list"` 或 `"grid"` 值），无效值则回退到默认的 `"list"` 模式

## 3. 测试与验收
- [x] 3.1 验证选择列表模式后刷新页面，页面恢复为列表模式
- [x] 3.2 验证选择宫格模式后刷新页面，页面恢复为宫格模式
- [x] 3.3 验证首次访问页面时（无保存记录）默认显示列表模式
- [x] 3.4 验证在 `localStorage` 中存储无效值时，页面能正确回退到默认列表模式

