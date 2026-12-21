---
title: "LLM without matrix multiplication: 96% less energy"
date: 2026-12-21T10:29:58Z
sourceUrl: "https://www.tomshardware.com/tech-industry/artificial-intelligence/researchers-develop-energy-efficient-llm-that-cuts-energy-use-96-percent-and-uses-only-2-5-watts-to-produce-100-words-per-second-approach-ditches-matrix-multiplication-for-simpler-arithmetic-without-ai-gpus"
tg_id: 7
---

Engineers at the University of California, Santa Cruz, have trained a language model to operate without matrix multiplication—the weights have only three values (−1, 0, +1), so instead of performing computationally expensive multiplications, the processor performs additions and subtractions, and self-attention is replaced by a recurrent memory mechanism akin to “context summarization.” On Intel Loihi 2 neuromorphic chips, the model outputs 100 words per second while consuming 2.5 W (−96% of the energy consumption compared to Transformers on a GPU), and its accuracy is almost on par with conventional LLMs—49.9% versus 50.7% across six benchmarks.
