---
title: "LLM без матричных умножений: минус 96% энергии"
date: 2026-12-21T10:29:58Z
sourceUrl: "https://www.tomshardware.com/tech-industry/artificial-intelligence/researchers-develop-energy-efficient-llm-that-cuts-energy-use-96-percent-and-uses-only-2-5-watts-to-produce-100-words-per-second-approach-ditches-matrix-multiplication-for-simpler-arithmetic-without-ai-gpus"
tg_id: 7
---

Инженеры Калифорнийского университета в Санта-Крузе научили языковую модель обходиться без матричного умножения — весов всего три значения (−1, 0, +1), так что вместо дорогих умножений процессор делает сложения и вычитания, а self-attention заменён рекуррентной памятью в духе «сводки контекста». На нейроморфных чипах Intel Loihi 2 модель выдаёт 100 слов в секунду, потребляя 2,5 Вт (−96% энергии против трансформеров на GPU), и по точности почти не отстаёт от обычных LLM — 49,9% против 50,7% на шести бенчмарках.
