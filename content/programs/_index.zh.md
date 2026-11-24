---
title: "节目"
description: "我的公开项目和实用工具"
lastmod: 2026-10-10
---

这里汇集了我的项目、脚本和应用程序。

<div class="resources-grid">

  <div class="resource-card">
    <div class="book-header">
      <h3>交通延误预测器</h3>
      <p class="book-author">莫斯科交通黑客马拉松 • 流式机器学习 • 地理匹配（HMM）</p>
    </div>
    <p class="book-review">
      城市公共交通延误流式预测：基于TCP的NDTP二进制协议、GPS与时刻表匹配
      、HMM将轨迹映射至OSM街道、基于69个特征且采用严格防泄漏机制的CatBoost模型。
      公正的流式评估：MAE 42秒，而基线模型为93秒。基于MapLibre的调度员仪表盘
      配备“假设”场景、Docker Compose（3个服务）、ONNX导出、18项测试。
      黑客马拉松任务解决方案，仅用2天独立开发完成（含代理），随后提交至代码库。
    </p>
    <a href="https://github.com/vikt-sav/transport-delay-predictor" target="_blank" class="resource-link">GitHub →</a>
  </div>

  <div class="resource-card">
    <div class="book-header">
      <h3>Norbert AI</h3>
      <p class="book-author">AI 助手</p>
    </div>
    <p class="book-review">
      Norbert AI——用于构建智能助手的现成架构。支持语义搜索、图数据库、RAG、网页搜索及学术数据库检索，并通过大型语言模型（LLM）实现标注与分析。
    </p>
    <a href="https://github.com/vikt-sav/norbert-ai" target="_blank" class="resource-link">GitHub →</a>
  </div>

  <div class="resource-card">
    <div class="book-header">
      <h3>VLM 缺陷检测</h3>
      <p class="book-author">视觉质量控制 • Qwen2.5-VL • QLoRA微调</p>
    </div>
    <p class="book-review">
      基于视觉语言模型的设备缺陷检测管道：通过QLoRA对Qwen2.5-VL-3B进行微调，
      完整流程：数据集 → 训练 → GGUF → Ollama。 在包含419张图像的基准数据集上对三种方法进行比较
      （6个MVTec AD类别）：微调后的视觉语言模型（VLM）超越了计算机视觉（CV）基线——F1值为0.84对0.75，召回率为0.93，且100%的有效JSON。
      结构化回答（故障/正常、类型、定位、严重程度），35个测试用例，FastAPI，CI。
    </p>
    <a href="https://github.com/vikt-sav/vLM-defect-detection" target="_blank" class="resource-link">GitHub →</a>
  </div>

  <div class="resource-card">
    <div class="book-header">
      <h3>多智能体翻译评估器</h3>
      <p class="book-author">翻译质量评估</p>
    </div>
    <p class="book-review">
      利用多个专用LLM代理和一名审核员，对机器翻译（英语→俄语）进行跨代理质量评估的系统。用于科学研究。
    </p>
    <a href="https://github.com/vikt-sav/multi-agent-translation-evaluator" target="_blank" class="resource-link">GitHub →</a>
  </div>

  <div class="resource-card">
    <div class="book-header">
      <h3>CargaPronto：运输延误预测</h3>
      <p class="book-author">机器学习 • 聚类 + 分类 • 教学项目</p>
    </div>
    <p class="book-review">
      针对物流运营商，采用K-Means算法进行客户分群（地理位置 + RFM用户画像），并利用CatBoost模型预测延误风险。
      按客户进行GroupShuffleSplit，采用无泄漏的fit-on-train聚类。测试ROC-AUC为0.7721（阈值为0.75）：聚类贡献了+0.015。
      关于“问题客户”的假设得到部分验证：行为特征具有解释力（重要性为15.4%），地理位置则无（6.0%）。
    </p>
    <a href="https://github.com/vikt-sav/unsupervised-learning-prediction-ml" target="_blank" class="resource-link">GitHub →</a>
  </div>

  <div class="resource-card">
    <div class="book-header">
      <h3>Logran</h3>
      <p class="book-author">跑步日志</p>
    </div>
    <p class="book-review">
      一款简单易用的跑步日志应用。支持自动计算配速和速度、历史记录、进度图表以及多用户功能。
    </p>
    <a href="https://github.com/vikt-sav/logrun-running-log" target="_blank" class="resource-link">GitHub →</a>
  </div>

  <div class="resource-card">
    <div class="book-header">
      <h3>JPG 转 PDF 转换器</h3>
      <p class="book-author">图片转换器</p>
    </div>
    <p class="book-review">
      一个简单的脚本，可自动收集文件夹中所有带序号的JPG文件，并将它们合并为一个PDF文档。
    </p>
    <a href="https://github.com/vikt-sav/jpg-to-pdf-compiler" target="_blank" class="resource-link">GitHub →</a>
  </div>

  <div class="resource-card">
    <div class="book-header">
      <h3>根据网络行为预测用户年龄</h3>
      <p class="book-author">机器学习 • 多类分类</p>
    </div>
    <p class="book-review">
      这是一个基于互联网行为数据构建用户年龄类别（0–4）预测模型的实践项目。
      项目中运用了线性模型、特征工程、指标分析和可视化技术。
      目标——F1-macro ≥ 0.75。
    </p>
    <a href="https://github.com/vikt-sav/user-age-prediction-ml" target="_blank" class="resource-link">GitHub →</a>
  </div>
</div>
