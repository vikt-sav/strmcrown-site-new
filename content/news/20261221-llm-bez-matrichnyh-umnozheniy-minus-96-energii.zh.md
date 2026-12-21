---
title: "不进行矩阵乘法的LLM：能耗降低96%"
date: 2026-12-21T10:29:58Z
sourceUrl: "https://www.tomshardware.com/tech-industry/artificial-intelligence/researchers-develop-energy-efficient-llm-that-cuts-energy-use-96-percent-and-uses-only-2-5-watts-to-produce-100-words-per-second-approach-ditches-matrix-multiplication-for-simpler-arithmetic-without-ai-gpus"
tg_id: 7
---

加州大学圣克鲁兹分校的工程师们让语言模型学会了无需矩阵乘法——权重仅包含三个值（−1、0、 +1），因此处理器不再执行耗能的乘法运算，而是进行加减运算；同时，自注意力机制被“上下文汇总”风格的递归记忆所取代。 在英特尔Loihi 2神经形态芯片上，该模型每秒可生成100个单词，功耗仅为2.5瓦 （与基于GPU的Transformer模型相比，能耗降低了96%），其准确率几乎不逊于常规LLM——在六个基准测试中，准确率分别为49.9%和50.7%。
