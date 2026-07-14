---
name: wechat-miniprogram-ui
description: Build and refine native WeChat Mini Program pages and components with WXML, WXSS, JavaScript or TypeScript. Use when Codex needs to implement layouts, reusable components, page interactions, responsive behavior, accessibility, list performance, navigation, or visual states in a 微信小程序 project.
---

# 微信小程序页面与组件

先查看工程现有组件、设计规范、单位约定和基础库版本；延续原生或既有框架的写法，不在单个页面中引入无关的 UI 体系。

## 实现顺序

1. 明确页面路由、进入参数、数据状态和用户事件；为加载、空态、错误态、无权限和无网络定义界面。
2. 将可复用、独立的交互抽为组件，定义 `properties`、事件和插槽；组件通过事件上报意图，不直接修改父页面数据。
3. 编写 WXML 结构和 WXSS 样式，优先使用 `rpx`，同时处理安全区、超长文本、窄屏和不同状态。
4. 只通过最小范围的 `setData` 更新视图。不要传递大对象、函数或无关字段；为 `wx:for` 使用稳定的 `wx:key`。
5. 处理页面生命周期、下拉刷新、触底加载、返回和分享（仅按需求启用），并在异步完成前检查页面仍有效。

## 质量标准

- 使用语义清晰的命名和组件职责；样式不越界污染其他页面。
- 按钮防重复提交，输入进行格式和边界校验，危险操作需明确反馈。
- 长列表分页加载，图片给定尺寸并使用合适资源，避免 WXML 内复杂计算。
- 在开发者工具和真机检查布局、点击热区、滚动、深色/主题配置（如工程支持）和基础库兼容性。

交付时说明页面/组件、状态覆盖、性能取舍和验证结果。
