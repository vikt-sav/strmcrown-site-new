---
title: "Anthropic对Claude进行了限制，以防止其加速人工智能的开发"
date: 2026-12-21T10:30:26Z
sourceUrl: "https://www.anthropic.com/news/expanding-safeguards-ai-research"
tg_id: 9
tags: ["anthropic", "llm", "llm_development", "safety"]
---

从下一个 Opus 版本开始，Anthropic 将屏蔽针对 LLM 的预训练请求（架构、分词器、优化器、 扩展）的预训练请求——用户可见该限制，系统会自动回退到旧模型；而从 Fable 5.2 开始，“减速器”将直接嵌入权重中： 该模型会人为地减少对人工智能研究的了解，从而无法发现“计算倍增器”——这些算法能够将模型训练成本降低数倍。 作者的逻辑是：此类发现属于无法撤回的“创意”，它们会迅速在业界传播，可能加速AI的自我改进循环，或缩小中国在该领域的差距， 因此Anthropic有意识地牺牲了商业应用场景，并承认今年6月关于“隐形限制”的事件是一个失误，而这一措施本身是自愿的且不受欢迎的。
