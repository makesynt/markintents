---
slug: fivetran-warehouse-context-hybrid-queries-20261202
date: 2026-12-02
vendor: AI Engineer
genre: 演讲
kind: insight
url: https://www.youtube.com/watch?v=sMkeP2FQWbc&t=887s
---

# Fivetran 把指标定义和文档检索放进同一个数据仓库

Fivetran 的 George Fraser 演示了一个 F1 分析 Agent。它先从数据仓库查出表的定义和关系，再把结构化比赛数据与发布会文字的语义搜索结合起来作答。

## 先给 Agent 一张数据地图

Fraser 建议用数据团队已经维护的仓库和数据模型做底座，把表的用途、指标含义及数据关系写到仓库的元数据表。Agent 收到问题后先查目录，再决定读哪些表。这样，数据团队调整模型或定义时，也可以在原有的数据工作流中维护 Agent 需要的说明。

## 让一条分析同时用到数字和文字

演示把比赛数据和发布会文字放进 BigQuery，使用 dbt 整理数据，并用仓库里的向量索引检索发言。问到赛道上哪些弯最难时，Agent 可以一边查事故记录，一边查车手对相关路段的描述。这展示了混合查询的用法，回答的质量依赖于仓库的数据、文档覆盖和对典型问题的持续评估。
