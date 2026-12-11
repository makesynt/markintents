---
slug: gemini-cli-migration-hook-matcher-warning-20261211
date: 2026-12-11
vendor: Google Gemini
genre: 产品更新
kind: primitive
url: https://github.com/google-gemini/gemini-cli/releases/tag/v0.75.0-nightly.20261210.g35ffa2f5c
---

# Gemini CLI 夜间版在迁移时提示不兼容的会话钩子

从 Claude Code 迁移配置时，12 月 10 日夜间版会警告 `SessionStart` 的 `compact` 匹配条件在 Gemini CLI 不受支持，并保留迁入的原配置。需要在压缩上下文前触发检查的团队可以改用 `PreCompress`。
