---
slug: google-ironwood-moe-interleaved-microbatches-20261203
date: 2026-12-03
vendor: Google Developers Blog
genre: 工程复盘
kind: insight
url: https://developers.googleblog.com/en/benchmarking-moe-training-on-ironwood-part-2-pursuing-peak-performance/
---

# Google 用交错微批次隐藏 MoE 训练的通信等待

Google 在 Ironwood 上训练 DeepSeek-V3 时，将计算拆为两组交错的微批次，使一组计算覆盖另一组的 token 通信，并提前获取下一层的权重。文章给出了固定全局批量、单设备计算量下降时的调度取舍。
