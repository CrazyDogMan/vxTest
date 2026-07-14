---
name: wechat-miniprogram-test-release
description: Test, debug, prepare review materials, and release WeChat Mini Programs through WeChat Developer Tools and the WeChat Official Account Platform. Use when Codex needs to investigate 微信小程序 defects, perform device compatibility checks, prepare experience versions, configure submission details, respond to review risks, or plan a safe production release.
---

# 微信小程序测试与发布

先建立可复现的验收场景，测试真实主路径和失败路径；上线前核对生产配置而非只验证开发环境。

## 调试与测试

1. 记录问题的版本、设备、系统、基础库、账号、网络、复现步骤、预期和实际结果。
2. 在开发者工具检查编译、网络、Storage、性能和日志，并使用真机调试确认平台差异。
3. 回归登录、授权、页面跳转、表单、列表、接口异常、断网、慢网、重复点击和返回重入。
4. 验证关键机型、屏幕尺寸和目标基础库版本；对支付、定位、相册等能力测试授权拒绝与取消路径。
5. 修复后验证根因对应的场景及相邻流程，输出风险和未覆盖项。

## 提审与发布

1. 锁定版本号、生产 API/云环境、合法域名、隐私保护指引、用户协议、类目和所需资质。
2. 上传代码并创建体验版，使用真实流程和审查账号完整验收；体验版与提审说明必须一致。
3. 准备功能说明、测试账号/路径、截图、隐私与敏感能力说明。不要隐藏审核所需入口或依赖口头说明。
4. 审核通过后按发布窗口上线，观察错误率、核心漏斗、接口告警和用户反馈。高风险变更预先准备回滚版本或服务端降级开关。

交付时附测试范围、真机结果、提审前置条件、发布状态和回滚决策。
