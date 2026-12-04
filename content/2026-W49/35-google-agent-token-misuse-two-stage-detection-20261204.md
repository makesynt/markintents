---
slug: google-agent-token-misuse-two-stage-detection-20261204
date: 2026-12-04
vendor: Google Developers Blog
genre: 工程复盘
kind: insight
url: https://developers.googleblog.com/en/catch-token-misuse-with-agent-anomaly-detection/
---

# Google 先筛可疑轨迹，再判断 Agent 是否在空转

Google 用低开销信号筛选异常消耗的 Agent 会话，再让 Gemini 审查完整轨迹，区分正常长任务与反复生成却没有进展的任务。文章给出模拟文档审查的对照实验，并注明检测在后台进行，代码类任务需要重新验证。
