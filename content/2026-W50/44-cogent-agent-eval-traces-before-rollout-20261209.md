---
slug: cogent-agent-eval-traces-before-rollout-20261209
date: 2026-12-09
vendor: LangChain Blog
genre: 工程案例
kind: insight
url: https://www.langchain.com/blog/how-cogent-security-is-building-the-first-ai-native-cyber-defense-factory-with-langsmith
---

# Cogent 在改 Agent 系统提示后要求附上轨迹评测报告

据 LangChain 的工程案例，Cogent 在预发数据上重复跑代表性问题，让评审模型同时看最终答案和工具调用记录。改系统提示的拉取请求须附汇总报告，生产发现的新失败补回题集。换模型或大改技能时，团队先按轨迹归类失败原因，再小范围放量。
