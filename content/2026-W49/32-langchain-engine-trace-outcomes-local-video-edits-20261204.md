---
slug: langchain-engine-trace-outcomes-local-video-edits-20261204
date: 2026-12-04
vendor: LangChain
genre: 工程复盘
kind: insight
url: https://www.langchain.com/blog/goal-oriented-agent-improvement-langsmith-engine
---

# LangChain 用产物是否发布定位视频 Agent 的重做问题

LangChain 把产物最终是否发布回填到运行轨迹，再比较相似请求的处理路径。团队借此发现局部修改会让 Agent 重做整段视频，随后改为只更新相关场景，并加入测试来检查其余场景是否保留。
