---
slug: langchain-persistent-agent-memory-scopes-20261209
date: 2026-12-09
vendor: LangChain Blog
genre: 工程文章
kind: insight
url: https://www.langchain.com/blog/building-persistent-agents
---

# LangChain 给常驻 Agent 的记忆划分三种作用域

LangChain 建议把个人偏好限制在该用户内，把同一 Agent 学到的工作经验在其用户间共享，把组织政策作为通常只读的记忆给多个 Agent 使用。Deep Agents 支持在启动时加载需要的记忆，其余内容可通过虚拟文件系统按需读取。
