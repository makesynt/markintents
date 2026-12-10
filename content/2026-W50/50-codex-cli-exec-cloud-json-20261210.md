---
slug: codex-cli-exec-cloud-json-20261210
date: 2026-12-10
vendor: OpenAI
genre: 产品更新
kind: primitive
url: https://github.com/openai/codex/releases/tag/rust-v0.175.0
---

# Codex CLI 支持从脚本运行云任务并输出 JSON 事件

Codex CLI 0.175.0 新增 `codex exec --cloud`。脚本可以启动云任务或续接已有的云会话，并以 JSON 事件流读取结果，供 CI 和其他自动化工具处理。
