---
name: wechat-miniprogram-api
description: Integrate backend APIs, WeChat login, session management, data loading, and error handling in WeChat Mini Programs. Use when Codex needs to add or debug wx.request calls, authentication, token refresh, API environments, pagination, request interceptors, secure client behavior, or frontend-backend contracts for 微信小程序.
---

# 微信小程序接口与鉴权

将网络、鉴权和业务接口集中封装；页面只调用语义化服务，不直接散落 `wx.request` 和令牌处理逻辑。

## 接入流程

1. 明确接口契约：请求/响应字段、状态码、业务错误、分页、幂等键、超时与重试规则。
2. 按开发、测试、生产环境管理 API 基址。密钥只存在服务端；前端不保存服务端密钥或信任敏感业务结果。
3. 封装请求客户端：请求头、超时、统一响应解包、错误转换和可脱敏的日志。仅对安全且幂等的请求有限重试。
4. 使用 `wx.login` 获取临时凭证并交由服务端换取应用会话。以服务端失效规则为准；并发刷新时复用同一个刷新任务，避免请求风暴。
5. 在页面显示 loading、空态和可执行的错误反馈。分页使用稳定游标或页码，防止重复追加、乱序和重复触底请求。

## 安全与验证

- 校验合法域名、HTTPS、环境配置和请求参数；记录请求 ID 而不是敏感凭证或个人信息。
- 为 401/403、限流、网络超时、服务端 5xx 和业务错误分别定义行为。
- 验证登录、令牌过期、刷新失败、退出登录、慢网、断网、重复提交和接口字段缺失。
- 涉及支付、手机号或身份信息时，核对服务端签名、回调验签和最小化采集；不要在客户端自行判定最终结果。

交付时列出接口契约变化、环境配置项、失败处理和已执行的回归场景。
