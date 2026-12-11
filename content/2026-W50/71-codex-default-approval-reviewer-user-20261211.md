---
slug: codex-default-approval-reviewer-user-20261211
date: 2026-12-11
vendor: OpenAI
genre: 产品更新
kind: primitive
url: https://github.com/openai/codex/releases/tag/rust-v0.176.0
---

# Codex CLI 将审批请求默认交给用户

Codex CLI 0.176.0 调整了审批请求的默认处理方式，遇到需要批准的操作会直接询问用户。仍想使用自动复核的团队可以通过 `approvals_reviewer` 配置。
