---
slug: claude-code-directory-review-md-20261202
date: 2026-12-02
vendor: Anthropic
genre: 产品更新
kind: primitive
url: https://github.com/anthropics/claude-code/releases/tag/v2.1.334
---

# Claude Code 本地审查可按目录应用 REVIEW.md

Claude Code v2.1.334 让本地 `/code-review` 在审查已提交的变更时，也读取变更文件上级目录中的 `REVIEW.md`。例如，修改 `packages/billing/invoice.ts` 后，审查可以参考 `packages/billing/REVIEW.md` 中的金额舍入规则。团队可以把模块专属的检查项就近维护。
