---
slug: claude-message-batches-tracing-20261211
date: 2026-12-11
vendor: Anthropic
genre: API 更新
kind: primitive
url: https://platform.claude.com/docs/en/release-notes/overview#december-10-2026:~:text=anthropic.messages.create
---

# Claude 平台为 Message Batch 中的请求发送独立追踪记录

Claude 处理批次任务时，会为批次中的各个请求生成 `anthropic.messages.create` 追踪跨度。大批次可能产生大量记录，选择完整内容模式时记录会包括请求提示和模型回复。
