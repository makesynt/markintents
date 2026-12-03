---
slug: codex-cli-blocking-pretooluse-20261203
date: 2026-12-03
vendor: OpenAI
genre: 产品更新
kind: primitive
url: https://github.com/openai/codex/releases/tag/rust-v0.173.0
---

# Codex CLI 允许工具调用前的检查失败就阻止执行

Codex CLI 0.173.0 允许受支持的同步命令和 MCP 工具钩子把 `onFailure` 设为 `block`。配置后，`PreToolUse` 检查失败会阻止对应工具调用，团队可以用它执行工具运行前的检查规则。
