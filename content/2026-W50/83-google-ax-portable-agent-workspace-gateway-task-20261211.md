---
slug: google-ax-portable-agent-workspace-gateway-task-20261211
date: 2026-12-11
vendor: Google Developers Blog
genre: 工程文章
kind: insight
url: https://developers.googleblog.com/en/run-ai-agents-on-kubernetes-with-ax/
---

# Google 用三份声明将同一 Agent 任务从本地迁到 GKE

Google 的 AX 示例把起始文件、允许访问的模型服务和执行任务写入 Workspace、Gateway、Task，并用单独的探测任务验证沙箱看到的文件、网络与凭据边界。核对隔离后，再将同一份任务声明部署到 GKE。
