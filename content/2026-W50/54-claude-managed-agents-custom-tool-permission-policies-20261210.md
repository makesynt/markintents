---
slug: claude-managed-agents-custom-tool-permission-policies-20261210
date: 2026-12-10
vendor: Anthropic
genre: API 更新
kind: primitive
url: https://platform.claude.com/docs/en/release-notes/overview#december-9-2026:~:text=permission%20policies%20to%20custom%20tools
---

# Claude Managed Agents 为自定义工具新增调用审批策略

应用可以配置 `auto`，由服务器检查每次自定义工具调用，或配置 `always_ask`，由应用侧逐次批准。应用只执行已经获准的调用。未设策略的自定义工具现在会在 API 响应中标记为 `always_allow`。
