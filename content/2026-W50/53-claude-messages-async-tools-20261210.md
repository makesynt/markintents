---
slug: claude-messages-async-tools-20261210
date: 2026-12-10
vendor: Anthropic
genre: API 更新
kind: primitive
url: https://claude.com/changelog/async-tools-keep-claude-working
---

# Claude 可以在异步工具返回前继续处理其他工作

Messages API 的自定义工具可以先返回运行中状态，结果就绪后再发给 Claude。应用声明等待工具后，Claude 可以做其他工作，等到无事可做时再等结果。功能在 Messages API 正式可用，在 Claude Managed Agents 公测，具体支持取决于模型和平台。
