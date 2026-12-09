---
slug: gemini-cli-acp-session-close-20261209
date: 2026-12-09
vendor: Google Gemini
genre: 产品更新
kind: primitive
url: https://github.com/google-gemini/gemini-cli/releases/tag/v0.73.0
---

# Gemini CLI 稳定版允许编辑器通过 ACP 关闭会话

Gemini CLI 0.73.0 支持 ACP 的 `session/close`。编辑器可以在初始化时检测该能力，并在显式关闭会话时释放监听器和 MCP 连接、取消仍在执行的提示请求。
