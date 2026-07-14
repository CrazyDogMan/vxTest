---
name: wechat-miniprogram-cloud
description: Build WeChat Cloud Development features using cloud environments, cloud functions, cloud databases, storage, and access rules. Use when Codex needs to configure or modify 微信云开发, create cloud functions, query cloud database collections, upload files, define least-privilege permissions, isolate environments, or troubleshoot cloud behavior in a 微信小程序.
---

# 微信小程序云开发

先确认工程是否启用云开发、目标环境 ID 与部署权限；开发、测试和生产环境必须分离，避免测试数据写入生产。

## 实现流程

1. 在应用启动处初始化云环境；将环境 ID 按环境配置管理，不要把临时环境当生产默认值。
2. 设计集合与文档结构：访问模式、索引、分页、生命周期和数据归属要先确定。为用户数据建立可追溯的所有者字段。
3. 将需要可信执行、聚合、跨集合写入、敏感校验的逻辑放入云函数；客户端仅提交必要输入。
4. 使用最小权限安全规则。默认拒绝不必要的读写；关键写入在云函数中校验调用者身份、输入边界和资源归属。
5. 上传文件前校验类型与尺寸，使用不可预测的路径并保存业务元数据；为无用文件定义清理策略。

## 验证与运维

- 分别测试未登录、普通用户、资源所有者和管理员的读写权限。
- 验证云函数超时、重试、重复事件和部分失败；关键写操作应具备幂等性。
- 为常用查询建立索引，列表采用分页；避免全表扫描和把大文件直接写入数据库。
- 部署前核对云函数依赖、环境变量、数据库权限和存储规则；上线后监控错误日志、调用量和配额。

交付时说明环境、集合/函数/规则变更、部署动作、权限测试结果及回滚方案。
