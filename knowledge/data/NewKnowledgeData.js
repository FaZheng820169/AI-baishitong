const NewKnowledgeData = {
  chapters: [
    {
      id: "ch0",
      title: "前置知识：数学基础",
      icon: "fa-calculator",
      sections: [
        {
          id: "ch0-sec1",
          title: "0.1 线性代数",
          coreConcept: {
            text: "线性代数是 AI 的数学基石。向量、矩阵、张量是表示数据的基本方式，矩阵运算、特征值分解、奇异值分解是理解神经网络的关键。",
            whyImportant: "没有线性代数，就无法理解深度学习中的参数更新、梯度计算、卷积操作等核心概念。",
            oneSentence: "一句话：线性代数是 AI 的\"数学语言\"，让机器能够处理和理解数据。"
          },
          videos: [
            {
              title: "3Blue1Brown 线性代数系列",
              url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab",
              platform: "youtube",
              duration: "系列",
              thumbnail: "https://img.youtube.com/vi/kjBOesZCoqc/maxresdefault.jpg",
              recommended: true,
              description: "最直观的线性代数可视化讲解"
            },
            {
              title: "李宏毅 线性代数入门",
              url: "https://www.bilibili.com/video/BV1zW411Q7sK/",
              platform: "bilibili",
              duration: "45:00",
              thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Linear%20algebra%20matrices%20and%20vectors%20visualization&image_size=landscape_16_9",
              description: "深入浅出的入门讲解"
            }
          ],
          resources: [
            { title: "Linear Algebra Done Right", url: "https://linear.axler.net/", type: "book", description: "经典线性代数教材" },
            { title: "NumPy 官方文档", url: "https://numpy.org/doc/", type: "docs", description: "Python线性代数工具" }
          ],
          keywords: ["向量", "矩阵", "特征值", "张量"]
        },
        {
          id: "ch0-sec2",
          title: "0.2 概率论与统计学",
          coreConcept: {
            text: "概率论是理解机器学习算法的核心。从贝叶斯定理到最大似然估计，从高斯分布到信息论，概率思维贯穿整个AI领域。",
            whyImportant: "机器学习本质上是从数据中学习概率分布，统计方法是评估模型性能的基础。",
            oneSentence: "一句话：概率论让AI能够\"推理\"和\"预测\"，而不是简单的计算。"
          },
          videos: [
            {
              title: "概率论导论（MIT）",
              url: "https://www.youtube.com/playlist?list=PLUl4u3cNGP60hI9ATjSFgLZpbNJ7myAg6",
              platform: "youtube",
              duration: "系列",
              thumbnail: "https://img.youtube.com/vi/09mb78oiPkA/maxresdefault.jpg",
              recommended: true,
              description: "MIT经典课程"
            }
          ],
          resources: [
            { title: "概率论与数理统计", url: "https://book.douban.com/subject/25829667/", type: "book", description: "盛骤经典教材" },
            { title: "Deep Learning Book Ch.3", url: "https://www.deeplearningbook.org/contents/prob.html", type: "book", description: "深度学习圣经" }
          ],
          keywords: ["概率", "统计", "贝叶斯", "分布"]
        }
      ]
    },
    {
      id: "ch1",
      title: "第一章：AI 基础入门",
      icon: "fa-star",
      sections: [
        {
          id: "ch1-sec1",
          title: "1.1 什么是大语言模型？",
          coreConcept: {
            text: "大语言模型（Large Language Model，LLM）是一种基于深度学习的人工智能系统，通过在海量文本数据上训练，能够理解和生成人类语言。简单来说，它是一个\"语言预测器\"——给它一段文字，它能预测接下来最可能出现的内容。",
            whyImportant: "LLM 是当前 AI 革命的核心。它让机器第一次真正\"理解\"语言，为各种应用打开了大门：聊天、写作、编码、翻译、分析……",
            oneSentence: "一句话：LLM 是一个超级智能的\"语言猜谜游戏\"高手，能预测和生成人类语言。"
          },
          videos: [
            {
              title: "李沐：大语言模型入门",
              url: "https://www.bilibili.com/video/BV1H84y1w78Q/",
              platform: "bilibili",
              duration: "45:20",
              thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20neural%20network%20abstract%20technology%20background&image_size=landscape_16_9",
              recommended: true,
              description: "李沐老师的经典入门"
            },
            {
              title: "Andrej Karpathy: LLM 零到一",
              url: "https://www.youtube.com/watch?v=zjkBMFhNj_g",
              platform: "youtube",
              duration: "1:24:15",
              thumbnail: "https://img.youtube.com/vi/zjkBMFhNj_g/maxresdefault.jpg",
              description: "OpenAI前总监深度讲解"
            }
          ],
          resources: [
            { title: "OpenAI 官方文档", url: "https://openai.com/research", type: "docs", description: "最权威资料" },
            { title: "Transformer 原论文", url: "https://arxiv.org/abs/1706.03762", type: "paper", description: "Attention Is All You Need" }
          ],
          keywords: ["LLM", "大语言模型", "Transformer"]
        },
        {
          id: "ch1-sec2",
          title: "1.2 AI 发展史简史",
          coreConcept: {
            text: "从 1956 年达特茅斯会议开始，AI 经历了几次\"冬天\"和\"春天\"。直到 2022 年底 ChatGPT 发布，才真正走进大众视野。今天我们站在 AI 革命的起点。",
            whyImportant: "了解历史能让我们看清发展规律——从规则到统计，再到深度学习，每一步都有其必然性。",
            oneSentence: "一句话：AI 走了 70 年弯路，直到深度学习和大数据的出现才真正起飞。"
          },
          videos: [
            {
              title: "AI 发展史完整梳理",
              url: "https://www.bilibili.com/video/BV15Y411s7MP/",
              platform: "bilibili",
              duration: "30:00",
              thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20history%20timeline%20from%201950s%20to%20modern&image_size=landscape_16_9",
              recommended: true,
              description: "从1950至今的完整脉络"
            }
          ],
          resources: [
            { title: "《人工智能简史》", url: "https://book.douban.com/subject/30335955/", type: "book", description: "尼克经典著作" }
          ],
          keywords: ["AI历史", "达特茅斯", "深度学习"]
        },
        {
          id: "ch1-sec3",
          title: "1.3 主要AI模型概览",
          coreConcept: {
            text: "从 GPT 到 Claude，从 Llama 到 Mistral，AI 模型百花齐放。了解主流模型的特点、能力和适用场景，是选择合适工具的第一步。",
            whyImportant: "不同模型有不同的强项，选择正确的模型能事半功倍。",
            oneSentence: "一句话：没有最好的模型，只有最适合任务的模型。"
          },
          videos: [
            {
              title: "各大LLM模型对比评测",
              url: "https://www.bilibili.com/video/BV1mz4y1m7oD/",
              platform: "bilibili",
              duration: "25:00",
              thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Comparison%20of%20AI%20models%20GPT%20Claude%20Llama&image_size=landscape_16_9",
              recommended: true,
              description: "直观对比各大模型"
            }
          ],
          resources: [
            { title: "Hugging Face Leaderboard", url: "https://huggingface.co/spaces/HuggingFaceH4/open_llm_leaderboard", type: "link", description: "模型排行榜" }
          ],
          keywords: ["GPT", "Claude", "Llama", "Mistral"]
        }
      ]
    },
    {
      id: "ch2",
      title: "第二章：AI 核心技术",
      icon: "fa-microchip",
      sections: [
        {
          id: "ch2-sec1",
          title: "2.1 Transformer 架构",
          coreConcept: {
            text: "Transformer 是 2017 年提出的神经网络架构，核心是\"自注意力机制\"——让模型在处理每个词时，能同时关注句子中的其他词。这是现代 LLM 的基石。",
            whyImportant: "Transformer 解决了 RNN 的并行化问题，让训练更大的模型成为可能。",
            oneSentence: "一句话：Transformer 让 AI 能够\"读懂上下文\"。"
          },
          videos: [
            {
              title: "3Blue1Brown: 注意力机制可视化",
              url: "https://www.youtube.com/watch?v=eMlx5fFNoYc",
              platform: "youtube",
              duration: "28:45",
              thumbnail: "https://img.youtube.com/vi/eMlx5fFNoYc/maxresdefault.jpg",
              recommended: true,
              description: "最直观的可视化讲解"
            },
            {
              title: "李沐：Transformer 逐行解读",
              url: "https://www.bilibili.com/video/BV1Kv411T7Vw/",
              platform: "bilibili",
              duration: "1:45:00",
              thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Transformer%20architecture%20visualization&image_size=landscape_16_9",
              description: "代码级深度解析"
            }
          ],
          resources: [
            { title: "Attention Is All You Need", url: "https://arxiv.org/abs/1706.03762", type: "paper", description: "必读论文" },
            { title: "The Illustrated Transformer", url: "https://jalammar.github.io/illustrated-transformer/", type: "tutorial", description: "图解教程" }
          ],
          keywords: ["Transformer", "Attention", "自注意力"]
        },
        {
          id: "ch2-sec2",
          title: "2.2 微调与对齐",
          coreConcept: {
            text: "微调是在预训练模型基础上继续训练。对齐是让 AI 的回答符合人类价值观——有用、诚实、无害。RLHF 是 ChatGPT 成功的关键。",
            whyImportant: "预训练只是\"打底\"，微调才让模型真正能用。",
            oneSentence: "一句话：预训练让模型\"博学\"，微调让模型\"有用\"，对齐让模型\"安全\"。"
          },
          videos: [
            {
              title: "RLHF 原理解析",
              url: "https://www.bilibili.com/video/BV1k84y1w7Z5/",
              platform: "bilibili",
              duration: "28:15",
              thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=RLHF%20reinforcement%20learning%20from%20human%20feedback&image_size=landscape_16_9",
              recommended: true,
              description: "人类反馈强化学习详解"
            }
          ],
          resources: [
            { title: "InstructGPT 论文", url: "https://arxiv.org/abs/2203.02155", type: "paper", description: "ChatGPT前身" },
            { title: "LoRA", url: "https://github.com/microsoft/LoRA", type: "repo", description: "高效微调技术" }
          ],
          keywords: ["微调", "RLHF", "LoRA"]
        },
        {
          id: "ch2-sec3",
          title: "2.3 RAG 检索增强生成",
          coreConcept: {
            text: "RAG（Retrieval-Augmented Generation）是将外部知识库与大语言模型结合的技术。先检索相关知识，再让模型基于这些知识生成回答。",
            whyImportant: "RAG 解决了 LLM 的幻觉问题，让回答更加准确和可追溯。",
            oneSentence: "一句话：RAG 让 LLM 能够\"查阅资料\"后再回答。"
          },
          videos: [
            {
              title: "李沐：RAG 入门",
              url: "https://www.bilibili.com/video/BV1mH4y1X7bH/",
              platform: "bilibili",
              duration: "50:00",
              thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=RAG%20retrieval%20augmented%20generation%20concept&image_size=landscape_16_9",
              recommended: true,
              description: "深入浅出讲解RAG"
            }
          ],
          resources: [
            { title: "LangChain 文档", url: "https://python.langchain.com/", type: "docs", description: "RAG框架" },
            { title: "Pinecone", url: "https://www.pinecone.io/", type: "link", description: "向量数据库" }
          ],
          keywords: ["RAG", "检索", "向量数据库"]
        },
        {
          id: "ch2-sec4",
          title: "2.4 AI Agent 智能体",
          coreConcept: {
            text: "AI Agent 是能够自主完成复杂任务的 AI 系统。它能理解任务、规划步骤、调用工具、反思结果，是迈向通用人工智能的重要一步。",
            whyImportant: "Agent 让 AI 从\"回答问题\"升级为\"完成任务\"，开启了自动化的新篇章。",
            oneSentence: "一句话：AI Agent 是有\"行动力\"的 AI，能自己完成任务。"
          },
          videos: [
            {
              title: "AutoGen 入门教程",
              url: "https://www.bilibili.com/video/BV1aZ4y1H7vD/",
              platform: "bilibili",
              duration: "35:00",
              thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20agent%20autonomous%20system%20concept&image_size=landscape_16_9",
              recommended: true,
              description: "微软AutoGen框架教程"
            }
          ],
          resources: [
            { title: "AutoGen", url: "https://github.com/microsoft/autogen", type: "repo", description: "多智能体框架" },
            { title: "CrewAI", url: "https://www.crewai.com/", type: "link", description: "协作智能体" }
          ],
          keywords: ["Agent", "AutoGen", "智能体"]
        }
      ]
    },
    {
      id: "ch3",
      title: "第三章：AI 工具实战",
      icon: "fa-tools",
      sections: [
        {
          id: "ch3-sec1",
          title: "3.1 ChatGPT 高级用法",
          coreConcept: {
            text: "ChatGPT 不只是聊天——通过精心设计的提示词，你可以让它做分析、写作、编程、翻译等各种任务。提示工程是最重要的 AI 技能。",
            whyImportant: "好的提示词能让 GPT-4 的能力提升 2-3 倍。",
            oneSentence: "一句话：Prompt 是你和 AI 之间的翻译官，越精确，结果越好。"
          },
          videos: [
            {
              title: "提示工程完整教程",
              url: "https://www.bilibili.com/video/BV1PD4y1o7nd/",
              platform: "bilibili",
              duration: "52:30",
              thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Prompt%20engineering%20AI%20chatbot%20interface&image_size=landscape_16_9",
              recommended: true,
              description: "从零到高级技巧"
            }
          ],
          resources: [
            { title: "OpenAI Prompt 指南", url: "https://platform.openai.com/docs/guides/prompt-engineering", type: "docs", description: "官方最佳实践" },
            { title: "Prompt Engineering Guide", url: "https://www.promptingguide.ai/", type: "tutorial", description: "全面教程" }
          ],
          keywords: ["ChatGPT", "提示工程", "Prompt"]
        },
        {
          id: "ch3-sec2",
          title: "3.2 Hugging Face 模型库",
          coreConcept: {
            text: "Hugging Face 是全球最大的开源 AI 模型库，提供数千个预训练模型和易用的 API。是研究和开发 AI 应用的必备工具。",
            whyImportant: "不用从头训练，直接使用最先进的模型，大大降低了 AI 开发门槛。",
            oneSentence: "一句话：Hugging Face 是 AI 开发者的\"应用商店\"。"
          },
          videos: [
            {
              title: "Hugging Face 入门",
              url: "https://www.bilibili.com/video/BV18a411p7aB/",
              platform: "bilibili",
              duration: "40:00",
              thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Hugging%20Face%20AI%20model%20library%20concept&image_size=landscape_16_9",
              recommended: true,
              description: "快速上手Hugging Face"
            }
          ],
          resources: [
            { title: "Hugging Face Docs", url: "https://huggingface.co/docs", type: "docs", description: "官方文档" }
          ],
          keywords: ["Hugging Face", "Transformers", "模型库"]
        },
        {
          id: "ch3-sec3",
          title: "3.3 Python AI 开发环境",
          coreConcept: {
            text: "Python 是 AI 开发的主流语言。掌握 PyTorch、TensorFlow、Jupyter 等工具，是进行 AI 研究和开发的基础。",
            whyImportant: "工欲善其事，必先利其器。好的开发环境能让你事半功倍。",
            oneSentence: "一句话：Python + PyTorch/TensorFlow 是 AI 开发的黄金组合。"
          },
          videos: [
            {
              title: "PyTorch 入门教程",
              url: "https://www.bilibili.com/video/BV1eL4y1h7Qf/",
              platform: "bilibili",
              duration: "1:30:00",
              thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=PyTorch%20Python%20machine%20learning%20framework&image_size=landscape_16_9",
              recommended: true,
              description: "李沐PyTorch教程"
            }
          ],
          resources: [
            { title: "PyTorch 官网", url: "https://pytorch.org/", type: "docs", description: "官方文档" },
            { title: "TensorFlow 官网", url: "https://www.tensorflow.org/", type: "docs", description: "Google框架" }
          ],
          keywords: ["Python", "PyTorch", "TensorFlow"]
        }
      ]
    },
    {
      id: "ch4",
      title: "第四章：AI 部署与工程",
      icon: "fa-server",
      sections: [
        {
          id: "ch4-sec1",
          title: "4.1 模型部署入门",
          coreConcept: {
            text: "模型部署是将训练好的模型应用到生产环境的过程。涉及模型压缩、推理优化、API 服务搭建等技术。",
            whyImportant: "训练出好模型只是第一步，能高效部署才能产生实际价值。",
            oneSentence: "一句话：部署让 AI 模型从实验室走向真实世界。"
          },
          videos: [
            {
              title: "模型部署实战",
              url: "https://www.bilibili.com/video/BV1mG4y1x7H4/",
              platform: "bilibili",
              duration: "1:00:00",
              thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20model%20deployment%20server%20infrastructure&image_size=landscape_16_9",
              recommended: true,
              description: "从训练到部署完整流程"
            }
          ],
          resources: [
            { title: "FastAPI", url: "https://fastapi.tiangolo.com/", type: "link", description: "API框架" },
            { title: "ONNX", url: "https://onnx.ai/", type: "link", description: "开放神经网络交换格式" }
          ],
          keywords: ["部署", "推理", "API"]
        },
        {
          id: "ch4-sec2",
          title: "4.2 推理优化技术",
          coreConcept: {
            text: "推理优化是提升模型运行效率的关键技术，包括量化、剪枝、知识蒸馏等方法，让模型在保持精度的同时运行得更快、占用更少资源。",
            whyImportant: "优化后的模型可以部署在资源受限的设备上，降低运行成本。",
            oneSentence: "一句话：推理优化让 AI 跑得更快、更省资源。"
          },
          videos: [
            {
              title: "大模型推理优化",
              url: "https://www.bilibili.com/video/BV1aY4y1N7eW/",
              platform: "bilibili",
              duration: "45:00",
              thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20model%20optimization%20quantization%20pruning&image_size=landscape_16_9",
              recommended: true,
              description: "量化、剪枝、蒸馏详解"
            }
          ],
          resources: [
            { title: "vLLM", url: "https://github.com/vllm-project/vllm", type: "repo", description: "高效推理引擎" },
            { title: "Triton Inference Server", url: "https://developer.nvidia.com/triton-inference-server", type: "link", description: "NVIDIA推理服务" }
          ],
          keywords: ["量化", "剪枝", "vLLM"]
        }
      ]
    },
    {
      id: "ch5",
      title: "第五章：AI 安全与伦理",
      icon: "fa-shield-alt",
      sections: [
        {
          id: "ch5-sec1",
          title: "5.1 AI 安全风险",
          coreConcept: {
            text: "AI 系统存在多种安全风险：幻觉、偏见、对抗攻击、数据泄露等。理解这些风险是安全使用 AI 的前提。",
            whyImportant: "随着 AI 应用越来越广泛，安全问题变得越来越重要，关系到个人隐私和社会稳定。",
            oneSentence: "一句话：安全是 AI 发展的底线，不能忽视。"
          },
          videos: [
            {
              title: "AI 安全入门",
              url: "https://www.bilibili.com/video/BV1KG411k7aE/",
              platform: "bilibili",
              duration: "35:00",
              thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20safety%20security%20ethical%20AI%20concept&image_size=landscape_16_9",
              recommended: true,
              description: "AI安全风险详解"
            }
          ],
          resources: [
            { title: "AI Safety Alliance", url: "https://www.aisafetyalliance.com/", type: "link", description: "AI安全联盟" },
            { title: "FHI", url: "https://www.fhi.ox.ac.uk/", type: "link", description: "未来人类研究所" }
          ],
          keywords: ["AI安全", "幻觉", "偏见"]
        },
        {
          id: "ch5-sec2",
          title: "5.2 AI 伦理与法规",
          coreConcept: {
            text: "AI 伦理探讨 AI 应该如何被开发和使用，涉及公平性、透明度、问责制等问题。各国也在制定相关法规规范 AI 发展。",
            whyImportant: "技术发展需要伦理和法规的约束，才能确保 AI 造福人类。",
            oneSentence: "一句话：好的 AI 不仅要强大，还要善良、公平、可解释。"
          },
          videos: [
            {
              title: "AI 伦理与法规",
              url: "https://www.bilibili.com/video/BV1yB4y1S7vQ/",
              platform: "bilibili",
              duration: "40:00",
              thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20ethics%20regulation%20policy%20framework&image_size=landscape_16_9",
              recommended: true,
              description: "EU AI Act解读"
            }
          ],
          resources: [
            { title: "EU AI Act", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1120", type: "link", description: "欧盟AI法案" },
            { title: "中国生成式AI服务管理暂行办法", url: "http://www.cac.gov.cn/2023-07/13/c_1690898327028587.htm", type: "link", description: "中国法规" }
          ],
          keywords: ["伦理", "法规", "EU AI Act"]
        }
      ]
    },
    {
      id: "ch6",
      title: "第六章：AI 行业应用",
      icon: "fa-industry",
      sections: [
        {
          id: "ch6-sec1",
          title: "6.1 AI 在各行业的应用",
          coreConcept: {
            text: "AI 正在改变各个行业：医疗诊断、金融风控、智能制造、教育个性化、交通自动驾驶……几乎没有哪个行业能置身事外。",
            whyImportant: "了解 AI 在不同行业的应用，能帮助我们找到自己领域的切入点。",
            oneSentence: "一句话：AI 不是未来，而是现在正在发生的革命。"
          },
          videos: [
            {
              title: "AI 行业应用案例",
              url: "https://www.bilibili.com/video/BV1Bt4y1W7mY/",
              platform: "bilibili",
              duration: "50:00",
              thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20applications%20in%20healthcare%20finance%20manufacturing&image_size=landscape_16_9",
              recommended: true,
              description: "医疗、金融、制造案例"
            }
          ],
          resources: [
            { title: "麦肯锡 AI 报告", url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-economic-potential-of-generative-ai-the-next-productivity-frontier", type: "link", description: "行业分析报告" }
          ],
          keywords: ["医疗", "金融", "制造", "教育"]
        },
        {
          id: "ch6-sec2",
          title: "6.2 提示词工程进阶",
          coreConcept: {
            text: "高级提示词技术包括角色设定、思维链、少样本学习、自我反思等技巧，能显著提升 AI 的输出质量。",
            whyImportant: "掌握高级提示词技术，能让你从 AI 用户升级为 AI 专家。",
            oneSentence: "一句话：好的提示词能让普通模型发挥出顶级性能。"
          },
          videos: [
            {
              title: "高级提示词技巧",
              url: "https://www.bilibili.com/video/BV1nW4y1Z72a/",
              platform: "bilibili",
              duration: "1:00:00",
              thumbnail: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Advanced%20prompt%20engineering%20techniques&image_size=landscape_16_9",
              recommended: true,
              description: "思维链、少样本、反思"
            }
          ],
          resources: [
            { title: "Prompt Engineering Guide", url: "https://www.promptingguide.ai/", type: "tutorial", description: "全面指南" }
          ],
          keywords: ["提示词", "思维链", "CoT"]
        }
      ]
    }
  ]
};

window.NewKnowledgeData = NewKnowledgeData;