---
slug: gemini-cli-node22-sandbox-image-20261207
date: 2026-12-07
vendor: Google Gemini
genre: 预发布更新
kind: primitive
url: https://github.com/google-gemini/gemini-cli/releases/tag/v0.73.0-nightly.20261205.g8ba1fdb29
---

# Gemini CLI 的 Docker 沙箱改用 Node 22 和独立 CLI 包

12 月 5 日的 Gemini CLI nightly 将沙箱镜像改为多阶段构建。最终镜像使用 Node.js 22 和打包好的 CLI，避免安装整套工作区依赖，默认仍保留 npm 供沙箱内的工作流使用。
