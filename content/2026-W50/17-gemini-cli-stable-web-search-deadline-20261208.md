---
slug: gemini-cli-stable-web-search-deadline-20261208
date: 2026-12-08
vendor: Google Gemini
genre: 产品更新
kind: primitive
url: https://github.com/google-gemini/gemini-cli/releases/tag/v0.72.1
---

# Gemini CLI 稳定版为单次网页搜索设定 60 秒上限

Gemini CLI 0.72.1 将含重试在内的单次网页搜索限制在 60 秒内。到期会向 Agent 返回普通工具错误，用户取消也会终止重试，避免搜索卡住整轮工作。
