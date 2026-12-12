---
slug: claude-code-otel-errors-and-system-prompt-opt-in-20261212
date: 2026-12-12
vendor: Anthropic
genre: 版本更新
kind: primitive
url: https://github.com/anthropics/claude-code/releases/tag/v2.1.346
---

# Claude Code 在 OpenTelemetry 追踪中标记失败会话轮次

Claude Code 2.1.346 为请求和工具相关的追踪增加错误类型，并将失败轮次标记为 error，便于在监控里识别。使用者也可选择记录自定义或追加的系统提示，这项设置默认关闭。
