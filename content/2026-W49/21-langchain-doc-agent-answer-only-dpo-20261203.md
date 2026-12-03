---
slug: langchain-doc-agent-answer-only-dpo-20261203
date: 2026-12-03
vendor: LangChain
genre: 工程复盘
kind: insight
url: https://www.langchain.com/blog/fine-tuning-an-open-model-on-our-docs-agents-traces
---

# LangChain 用真实问答轨迹微调文档 Agent 的最终回答

LangChain 将生产问答按用法归类，构建带参考答案的任务，并在复刻生产工具的测试环境中比较训练方法。团队部署了只对最终回答做偏好训练的版本，再用线上分流同时检查文档支撑度和延迟。
