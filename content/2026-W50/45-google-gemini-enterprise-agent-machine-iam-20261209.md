---
slug: google-gemini-enterprise-agent-machine-iam-20261209
date: 2026-12-09
vendor: Google Developers Blog
genre: 工程文章
kind: insight
url: https://developers.googleblog.com/en/securing-machine-to-machine-access-to-gemini-enterprise-agents/
---

# Google 用两层 IAM 限制机器账号能调用哪个 Agent

Google 的工程示例先在项目层允许机器调用 Gemini Enterprise API，再只在单个受限 Agent 上授予执行权限。样例分别测试同一个机器账号可以调用 IT 事件 Agent、却无法访问财务政策 Agent，验证共享应用里的隔离是否有效。
