# AI 资讯筛选与摘要标准

## 目的与边界

由 AI 执行资料发现、筛选、核验和摘要生成，为 MarkIntents 提供与 AI 技术和组织变化有关的高价值资讯。定时任务于北京时间每天 08:50 发起检查，记录核验结果，并自动发布通过标准的条目。仓库的 GitHub Actions 负责构建和部署。

## 输入与范围

- 以 Asia/Shanghai 记录窗口。从 `reports/` 中最近一次已完成检查的实际截止时间（不含）起，到本次检查开始时记录的实际截止时间（含）止。首次运行无历史记录时回看 24 小时。漏跑或失败后从最近一次已完成检查的截止时间接续。对未能核验且没有可用替代入口的来源，在报告里保留其待续查起点，下一次单独补查。
- 文章和产品更新按原文首次公开发布时间筛选。YouTube 视频按待收录的那条录像在发布频道首次公开的时间筛选，优先用官方订阅的 `published` 核对。录像在窗口内首次公开且核心做法未被 MarkIntents 收录，即使同一场演讲已有站外直播、讲稿或配文，也可以进入筛选。站外早期材料可用于核验，视频元数据的更新时间只作参考。
- 有时间和时区时换算成北京时间。仅有日期时，查看发布方日期范围与窗口是否重叠，先查官方订阅、版本记录或公告能否补足时间。仍只有日期且处于边界时，用上次核验记录和既有稿件核对，首次查到的合格条目可纳入并注明日期精度。按实际合格条数收录，允许任一分类为空。
- 产品、模型和 API 更新从官方 changelog 获取，包括厂商在官方仓库发布并附有具体变更的版本说明。首页标题直接链接到对应更新条目的页面或锚点，相关公告和文档可补充核验。
- Insight 聚焦科技领域，核心问题须直接涉及 AI 研究、软件与数据工程，或科技产品的设计、开发、评估、上线和维护。优先选能说明具体技术决策、工程取舍或产品做法的可核验材料。
- 组织类 Insight 须说明科技产品或技术团队的具体做法，例如怎样分配 Agent 的验收责任、安排代码评审或调整产品研发分工。排除以采购、库存、物流等一般业务运营为主的案例，即使其中使用了 AI。略过以企业采用率、问卷统计、投入回报或例行汇报为主的选题。
- 不收入纯广告、无实质信息的预告、未获佐证的传闻、与已有条目重复的同一事件或无可核实内容的候选。检索结果片段、标题和厂商主页只能用于发现，不能单独支撑摘要；打开原文并核验有用内容。

## 来源清单

### Primitive

通过表中发布者的博客或 X 账号发现更新。表中的官方更新入口是产品 changelog 或厂商在官方仓库发布的版本说明。用它核对具体变更、发布时间、发布阶段和适用范围。首页标题直链核对过的具体更新条目。

| 关注对象 | 博客或 X | 官方更新入口 |
| --- | --- | --- |
| Grok Build（原 Cursor） | [Grok News](https://grok.com/news) | [Grok Build 更新日志](https://grok.com/product/build/changelog) |
| OpenAI | [OpenAI News](https://openai.com/news/) · [@OpenAIDevs](https://x.com/OpenAIDevs) | [ChatGPT 与 Codex 更新日志](https://learn.chatgpt.com/docs/changelog) · [OpenAI API 更新日志](https://developers.openai.com/api/docs/changelog) |
| Anthropic | [Anthropic News](https://www.anthropic.com/news) · [Claude Blog](https://claude.com/blog) · [@AnthropicAI](https://x.com/AnthropicAI) | [Claude Code 更新日志](https://code.claude.com/docs/en/changelog) · [Claude Platform 更新日志](https://platform.claude.com/docs/en/release-notes/overview) |
| Google Gemini | [@GeminiApp](https://x.com/GeminiApp) | [Gemini Apps 更新日志](https://gemini.google/release-notes/) · [Gemini API 更新日志](https://ai.google.dev/gemini-api/docs/changelog) · [Gemini CLI 版本记录](https://github.com/google-gemini/gemini-cli/releases) |
| Google Antigravity | [@antigravity](https://x.com/antigravity) | [Antigravity 更新日志](https://antigravity.google/docs/changelog) |
| Google DeepMind | [Google DeepMind Blog](https://deepmind.google/blog/) · [@GoogleDeepMind](https://x.com/GoogleDeepMind) | 按公告涉及的产品查其官方 changelog，例如 [Gemini API 更新日志](https://ai.google.dev/gemini-api/docs/changelog) |
| DeepSeek | [研究与动态](https://deepseek.com/news/) · [@deepseek_ai](https://x.com/deepseek_ai) | [DeepSeek API 更新日志](https://api-docs.deepseek.com/updates/) |

### Insight

工程博客、研究原文和技术演讲侧重可核验的 AI 实现、测试、上线和团队实践。与科技研发或产品团队直接相关的组织案例，优先从 MIT Sloan 和 INSEAD Knowledge 中选。California Management Review 和麦肯锡用于补充符合相同主题门槛的案例。YouTube 演讲和访谈按下文的字幕、讲稿和时间戳要求核验。

| 来源 | 关注入口 |
| --- | --- |
| MIT Sloan | [AI 专题](https://mitsloan.mit.edu/ideas-made-to-matter/topics/artificial-intelligence) |
| INSEAD Knowledge | [AI 专题](https://knowledge.insead.edu/artificial-intelligence) |
| LangChain Blog | [官方博客](https://www.langchain.com/blog) |
| OpenAI Blog | [工程文章](https://openai.com/news/engineering/) · [研究文章](https://openai.com/news/research/) |
| Claude Code Blog | [Claude Code 文章专题](https://claude.com/resources/articles?products=claude-code) |
| Google Developers Blog | [官方博客](https://developers.googleblog.com/) |
| California Management Review | [Insights](https://cmr.berkeley.edu/insights/) |
| 麦肯锡 | [组织与人才洞见](https://www.mckinsey.com/capabilities/people-and-organization/our-insights) |
| AI Engineer | [YouTube 频道](https://www.youtube.com/@aiDotEngineer) |
| Stanford HAI | [YouTube 频道](https://www.youtube.com/@stanfordhai) |
| MIT Sloan 视频 | [YouTube 频道](https://www.youtube.com/@MITSloan) |
| The Pragmatic Engineer | [YouTube 频道](https://www.youtube.com/@pragmaticengineer) · [频道订阅](https://www.youtube.com/feeds/videos.xml?channel_id=UCPbwhExawYrn9xxI21TFfyw) |
| Lenny’s Podcast | [YouTube 频道](https://www.youtube.com/@LennysPodcast) · [频道订阅](https://www.youtube.com/feeds/videos.xml?channel_id=UC6t1O76G0jYXOAoYCm153dA) |
| DeepLearning.AI | [YouTube 频道](https://www.youtube.com/channel/UCcIXc5mJsHVYTZR1maL5l9w) · [频道订阅](https://www.youtube.com/feeds/videos.xml?channel_id=UCcIXc5mJsHVYTZR1maL5l9w) |

The Pragmatic Engineer 和 Lenny’s Podcast 分别关注工程交付和产品团队的 AI 实践。DeepLearning.AI 优先选 AI Dev 大会中有代码演示或可复用案例的场次。

## 筛选与排序

1. 记录来源标题、原文链接、适用的发布时间、访问日期和可读取范围。按「输入与范围」核对时间窗口和链接，有时区换算时保留原始时间和换算后的时间。无法核实适用发布日期的候选记入排除记录。
2. 将候选与 `content/` 中现有条目和可查的既往发布记录比对，按具体变化或核心观点去重。`reports/` 中同题但尚未发布的草稿可复用。把同一次发布的公告与文档、同一篇文章的不同语言版本、同一场演讲的多个录像及其讲稿合为同一选题。已发布的选题有可核实的实质增量时可另收，并说明区别。Primitive 采用对应 changelog 条目的直达链接，视频 Insight 保留本次核验的具体录像，其他 Insight 采用最能支撑摘要的原文。
3. 每条按五项各 0–2 分评分，总分 0–10：
   - **相关性**：0 无直接 AI 关联；1 间接相关；2 直接涉及 AI 能力、实践或组织影响。
   - **新颖性**：0 与已发布条目重复或没有明确的技术信息；1 有增量但范围有限；2 有明确新功能、新发现或新观点。视频以核心做法是否为 MarkIntents 读者提供了本站尚未介绍的信息来评估。
   - **影响**：0 影响不明；1 涉及有限用户或场景；2 对目标读者的开发、决策或团队工作有明确意义。
   - **可核验性**：0 核心事实不能在可访问原文中核对；1 只能核实部分内容或为观点性材料；2 原文可核对核心事实、条件和时间。
   - **可操作性**：0 无具体启示；1 有可理解方向；2 有明确的应用场景、限制或决策线索。
4. 相关性和可核验性均至少为 1，且总分至少 6 才进入候选。主题超出科技领域的 Insight、重复条目、无原文或核心事实无法核实的条目直接排除。按总分降序，同分优先已核实的发布时间较新者。
5. 检索窗口、入选条目、排除理由和待续查来源写进核验报告。保留 Primitive 和 Insight 两类，空的分类写明本轮暂无合格条目。完成检查后，即使两类都为空，也在报告中记下截止时间供下一次接续。

## 摘要与来源核验

- 一条只讲一个主要事实或观点：中文标题力求明确、简短；摘要通常 1–2 句，说明发生了什么及其相关性，避免未经证实的结论和夸张词。
- 按原文区分产品公告、预览、逐步开放、实验、观点和已正式提供的功能；不把厂商宣传、实验结果或个案当成普遍事实。数字须保留适用条件、时间、对比基准和来源；条件无法核实时删去数字。
- 区分来源声称与独立验证：涉及性能、效率或组织影响的说法注明“据厂商”或“作者认为”，不把推断冒充事实。可以不写证据块；只有可准确溯源且与条件一致时才添加 quote 或 metrics。
- 若原文发布时间缺失、不可访问、存在冲突或条件不足，记录不确定性；关键事实无法核实时排除。发现过往条目可能不准确时另行标注，未经核验不悄悄覆盖。

## YouTube 文章独立复核

每篇拟发布的 YouTube Insight 均按以下流程核验。视频描述、章节和配套资料用于校对背景、术语及出处。

1. **取得完整字幕。** 核对字幕对应所选录像，覆盖正片全部发言，包括有实质内容的问答。优先使用发布方的字幕或带时间戳的转录。必要时用同一录像的完整转录补足，并核实关键段落。报告记录字幕来源、视频时长、字幕首末时间戳、已知缺段、讲者和录像的首次公开时间。
2. **写成独立文章。** 先写一两句列表摘要，再按论点和做法之间的关系组织正文。小标题写本节的问题或结论，案例和问答并入它们支持的段落。对照实验交代比较对象、判断指标和结论边界，编辑推导注明归属。在报告记英文字幕词数或中文字幕汉字数，以及正文汉字数。正文计数排除标题、小标题、列表摘要和元数据。篇幅用于定位可能压缩过度的段落，覆盖度以逐项核对为准。`vendor` 填频道名，`genre` 填「演讲」或「访谈」，`url` 填具体录像链接，可附关键位置。网站列表标题进入站内文章，文章页提供原视频链接。
3. **由独立 subagent 先读字幕，再看稿件。** 主 agent 启动只读复核 subagent，使用独立上下文。第一轮只提供原视频、完整字幕和核验要求，待 subagent 返回带时间戳的清单后，再提供当前待发 Markdown。清单至少覆盖主要论点及其关系、具体做法和决策条件、支撑证据、适用边界及结论。subagent 逐项对照正文，记录对应段落、覆盖情况、遗漏或合并的内容及理由，并从正文反查关键表述的来源与归属。
4. **补齐重要遗漏，再让 subagent 复核。** 主 agent 按核验结果补写影响读者理解论点、操作条件、结果或限制的细节，纠正误述或归属错误。把拟发布版本交回 subagent，复核问题是否解决、补写内容是否有来源。报告保存逐项结果、关键时间戳、改动和最终「通过」或「待复核」结论。
5. **按复核结果决定发布。** 缺完整字幕、独立复核未完成或仍有重要遗漏的条目标记为待复核，在下一次检查优先续查。报告保留原始窗口、视频链接、暂缓原因和草稿位置，续查按原窗口核验并重新去重。同一期其他通过核验的条目照常发布。

## 分类、日期与输出

- `primitive` 记录明确的新能力、产品/API 变化或技术原语。`insight` 收录科技领域的工程经验、研究观点、产品实践或直接相关的技术团队做法。一条只能选择一个分类，以核心内容为准。
- 网站 `date` 是本期的 Asia/Shanghai 日期，格式为 `YYYY-MM-DD`。同一期可收录窗口内跨日发布的条目，原文首发或视频公开时间、核验时间、可访问范围和评分另记在核验报告。网站按 `date` 显示最新一期，周次自动计算。
- 核验报告记录检索窗口、来源清单、评分、排除理由、每条候选的可核验事实和网站 Markdown 草稿。草稿使用 `slug`、`date`、`vendor`、`genre`、`kind`、`url`、标题和一段摘要。视频草稿在摘要后附正文，并遵守 README 格式。`slug` 唯一、不可复用。

## 定时发布

- 写入 `content/` 和提交前，逐条确认本期 YouTube 文章在报告中有对应待发版本的字幕独立复核通过记录。把通过核验的条目写入 `content/`，运行 `node scripts/build.js` 检查格式、首页数据及视频文章入口。校验通过后仅提交本期新增资讯并正常推送 `main`。
- 追踪 GitHub Actions 部署，核对线上首页的期次、条数和文章入口，在当期报告记录结果。两类都没有合格条目时，记录检查结果，首页继续展示最近一期。
- 发布失败时，在报告保留草稿和失败环节。重试前核对仓库和部署状态，确认拟发布的 YouTube 文章仍与已通过复核的版本一致，再从已完成的步骤接续，避免重复发布。
