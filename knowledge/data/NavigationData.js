const NavigationData = {
    chapters: [
        {
            id: 'ch0',
            title: 'AI数学与基础',
            subchapters: [
                {
                    id: 'sec0-1',
                    title: '数学基础',
                    items: [
                        { id: 'item011', title: '线性代数基础' },
                        { id: 'item012', title: '概率论与统计' },
                        { id: 'item013', title: '微积分与优化' },
                        { id: 'item014', title: '信息论基础' }
                    ]
                },
                {
                    id: 'sec0-2',
                    title: '机器学习基础',
                    items: [
                        { id: 'item021', title: '监督学习' },
                        { id: 'item022', title: '无监督学习' },
                        { id: 'item023', title: '强化学习' },
                        { id: 'item024', title: '评估指标与验证' }
                    ]
                },
                {
                    id: 'sec0-3',
                    title: '深度学习基础',
                    items: [
                        { id: 'item031', title: '神经网络架构' },
                        { id: 'item032', title: '反向传播算法' },
                        { id: 'item033', title: '优化器与正则化' },
                        { id: 'item034', title: '卷积神经网络' }
                    ]
                }
            ]
        },
        {
            id: 'ch1',
            title: '了解AI与大模型',
            subchapters: [
                {
                    id: 'sec1-1',
                    title: '人工智能基础',
                    items: [
                        { id: 'item111', title: '什么是人工智能?' },
                        { id: 'item112', title: '人工智能技术发展历史' },
                        { id: 'item113', title: '人工智能三大流派' },
                        { id: 'item114', title: '人工智能三要素' }
                    ]
                },
                {
                    id: 'sec1-2',
                    title: '人工智能关键技术',
                    items: [
                        { id: 'item121', title: '机器学习概述' },
                        { id: 'item122', title: '深度学习概述' },
                        { id: 'item123', title: '大语言模型(LLM)' }
                    ]
                },
                {
                    id: 'sec1-3',
                    title: 'AI算力基础',
                    items: [
                        { id: 'item131', title: 'GPU与CUDA' },
                        { id: 'item132', title: '分布式训练' },
                        { id: 'item133', title: '优化与部署' }
                    ]
                },
                {
                    id: 'sec1-4',
                    title: '大语言模型算法基础',
                    items: [
                        { id: 'item141', title: 'NLP基础与词嵌入' },
                        { id: 'item142', title: '预训练与自监督学习' },
                        { id: 'item143', title: '监督微调与RLHF' }
                    ]
                },
                {
                    id: 'sec1-5',
                    title: '大语言模型训练',
                    items: [
                        { id: 'item171', title: '大模型训练数据准备' },
                        { id: 'item172', title: '预训练' },
                        { id: 'item173', title: '指令微调(SFT)' },
                        { id: 'item174', title: '人类反馈强化学习(RLHF)' },
                        { id: 'item175', title: '分布式训练' }
                    ]
                },
                {
                    id: 'sec1-6',
                    title: '大语言模型推理',
                    items: [
                        { id: 'item161', title: '解码策略' },
                        { id: 'item162', title: '推理优化' },
                        { id: 'item163', title: '服务部署' }
                    ]
                },
                {
                    id: 'sec1-7',
                    title: '大语言模型应用开发关键技术',
                    items: [
                        { id: 'item181', title: '提示词工程' },
                        { id: 'item182', title: 'Function Call' },
                        { id: 'item183', title: 'MCP' },
                        { id: 'item184', title: 'RAG' },
                        { id: 'item185', title: 'AI Agent' }
                    ]
                }
            ]
        },
        {
            id: 'ch2',
            title: '会用AI大模型',
            subchapters: [
                {
                    id: 'sec2-1',
                    title: '怎么用大模型',
                    items: [
                        { id: 'item241', title: '通过网页端使用' },
                        { id: 'item242', title: '通过API调用' }
                    ]
                },
                {
                    id: 'sec2-2',
                    title: '提示词工程',
                    items: [
                        { id: 'item221', title: '什么是提示词' },
                        { id: 'item222', title: '为什么需要提示词工程' },
                        { id: 'item223', title: '提示词的写作技巧' },
                        { id: 'item224', title: '提示词工程调优流程' },
                        { id: 'item225', title: '让大模型写提示词' },
                        { id: 'item226', title: '提示工程实战案例' }
                    ]
                },
                {
                    id: 'sec2-3',
                    title: '大模型典型使用案例',
                    items: [
                        { id: 'item231', title: '使用大模型做内容创作' },
                        { id: 'item232', title: '使用大模型写代码' }
                    ]
                }
            ]
        },
        {
            id: 'ch3',
            title: '会模型部署和集成',
            subchapters: [
                {
                    id: 'sec3-1',
                    title: '模型部署典型场景',
                    items: [
                        { id: 'item361', title: '云端部署' },
                        { id: 'item362', title: '边缘部署' },
                        { id: 'item363', title: '私有化部署' }
                    ]
                },
                {
                    id: 'sec3-2',
                    title: '模型部署典型方式',
                    items: [
                        { id: 'item321', title: 'API服务部署' },
                        { id: 'item322', title: '容器化部署' },
                        { id: 'item323', title: 'Kubernetes编排' }
                    ]
                },
                {
                    id: 'sec3-3',
                    title: '模型选型',
                    items: [
                        { id: 'item331', title: '模型选择策略' },
                        { id: 'item332', title: '开源模型选择' },
                        { id: 'item333', title: '闭源模型选择' }
                    ]
                },
                {
                    id: 'sec3-4',
                    title: '大模型推理部署框架',
                    items: [
                        { id: 'item341', title: 'vLLM' },
                        { id: 'item342', title: 'Text Generation Inference' },
                        { id: 'item343', title: 'llama.cpp' }
                    ]
                },
                {
                    id: 'sec3-5',
                    title: '大模型常用集成工具',
                    items: [
                        { id: 'item351', title: 'LangChain' },
                        { id: 'item352', title: 'LlamaIndex' },
                        { id: 'item353', title: 'FastChat' }
                    ]
                }
            ]
        },
        {
            id: 'ch4',
            title: '会做大模型应用开发',
            subchapters: [
                {
                    id: 'sec4-1',
                    title: '大模型应用开发范式',
                    items: [
                        { id: 'item414', title: '工作流 (workflow)' },
                        { id: 'item431', title: 'RAG' },
                        { id: 'item432', title: 'RAG应用开发' },
                        { id: 'item433', title: 'AI Agent' }
                    ]
                },
                {
                    id: 'sec4-2',
                    title: 'Agent开发实践',
                    items: [
                        { id: 'item421', title: 'Agent架构设计' },
                        { id: 'item422', title: '工具集成' },
                        { id: 'item423', title: '记忆管理' },
                        { id: 'item424', title: '多Agent协作' },
                        { id: 'item425', title: 'Agent评估' }
                    ]
                }
            ]
        },
        {
            id: 'ch5',
            title: '模型微调技术',
            subchapters: [
                {
                    id: 'sec5-1',
                    title: '微调基础',
                    items: [
                        { id: 'item521', title: '微调的必要性' },
                        { id: 'item522', title: '全量微调 vs 参数高效微调' },
                        { id: 'item523', title: '微调数据准备' }
                    ]
                },
                {
                    id: 'sec5-2',
                    title: 'LoRA系列方法',
                    items: [
                        { id: 'item531', title: 'LoRA原理' },
                        { id: 'item532', title: 'QLoRA' },
                        { id: 'item533', title: 'LoRA实战' }
                    ]
                },
                {
                    id: 'sec5-3',
                    title: '其他PEFT方法',
                    items: [
                        { id: 'item541', title: 'Adapter' },
                        { id: 'item542', title: 'Prefix Tuning' },
                        { id: 'item543', title: 'Prompt Tuning' }
                    ]
                },
                {
                    id: 'sec5-4',
                    title: '指令微调',
                    items: [
                        { id: 'item551', title: '指令数据构建' },
                        { id: 'item552', title: 'SFT训练流程' },
                        { id: 'item553', title: '评估与迭代' }
                    ]
                },
                {
                    id: 'sec5-5',
                    title: 'RLHF对齐',
                    items: [
                        { id: 'item561', title: '奖励模型' },
                        { id: 'item562', title: 'PPO算法' },
                        { id: 'item563', title: 'DPO方法' }
                    ]
                },
                {
                    id: 'sec5-6',
                    title: '微调工具与平台',
                    items: [
                        { id: 'item571', title: 'HuggingFace TRL' },
                        { id: 'item572', title: 'Axolotl' },
                        { id: 'item573', title: 'LLaMA-Factory' }
                    ]
                }
            ]
        },
        {
            id: 'ch6',
            title: 'RAG与知识增强',
            subchapters: [
                {
                    id: 'sec6-1',
                    title: 'RAG基础',
                    items: [
                        { id: 'item611', title: 'RAG架构概述' },
                        { id: 'item612', title: '检索技术' },
                        { id: 'item613', title: '生成增强' },
                        { id: 'item614', title: '评估方法' }
                    ]
                },
                {
                    id: 'sec6-2',
                    title: '向量数据库',
                    items: [
                        { id: 'item621', title: '向量数据库对比' },
                        { id: 'item622', title: 'Milvus' },
                        { id: 'item623', title: 'Pinecone' },
                        { id: 'item624', title: 'Chroma' }
                    ]
                },
                {
                    id: 'sec6-3',
                    title: '高级RAG技术',
                    items: [
                        { id: 'item631', title: '多路召回' },
                        { id: 'item632', title: '重排序' },
                        { id: 'item633', title: 'HyDE' },
                        { id: 'item634', title: '自查询检索' }
                    ]
                },
                {
                    id: 'sec6-4',
                    title: 'Graph RAG',
                    items: [
                        { id: 'item641', title: '知识图谱' },
                        { id: 'item642', title: 'GraphRAG框架' },
                        { id: 'item643', title: '实战案例' }
                    ]
                }
            ]
        },
        {
            id: 'ch7',
            title: 'AI Agent开发',
            subchapters: [
                {
                    id: 'sec7-1',
                    title: 'Agent基础',
                    items: [
                        { id: 'item711', title: 'Agent核心概念' },
                        { id: 'item712', title: 'ReAct模式' },
                        { id: 'item713', title: '规划与执行' },
                        { id: 'item714', title: '工具使用' }
                    ]
                },
                {
                    id: 'sec7-2',
                    title: 'Agent框架',
                    items: [
                        { id: 'item721', title: 'LangGraph' },
                        { id: 'item722', title: 'AutoGen' },
                        { id: 'item723', title: 'CrewAI' },
                        { id: 'item724', title: '框架对比' }
                    ]
                },
                {
                    id: 'sec7-3',
                    title: '多Agent系统',
                    items: [
                        { id: 'item731', title: '多Agent协作' },
                        { id: 'item732', title: '角色分工' },
                        { id: 'item733', title: '通信协议' },
                        { id: 'item734', title: '案例实战' }
                    ]
                },
                {
                    id: 'sec7-4',
                    title: 'Agent安全',
                    items: [
                        { id: 'item741', title: '安全风险' },
                        { id: 'item742', title: '防护措施' },
                        { id: 'item743', title: '审计与监控' },
                        { id: 'item744', title: '最佳实践' }
                    ]
                }
            ]
        },
        {
            id: 'ch8',
            title: '多模态AI',
            subchapters: [
                {
                    id: 'sec8-1',
                    title: '多模态基础',
                    items: [
                        { id: 'item811', title: '多模态学习概述' },
                        { id: 'item812', title: '视觉语言模型' },
                        { id: 'item813', title: '跨模态对齐' },
                        { id: 'item814', title: '评估基准' }
                    ]
                },
                {
                    id: 'sec8-2',
                    title: '主流多模态模型',
                    items: [
                        { id: 'item821', title: 'GPT-4V' },
                        { id: 'item822', title: 'Gemini' },
                        { id: 'item823', title: 'LLaVA' },
                        { id: 'item824', title: '模型对比' }
                    ]
                },
                {
                    id: 'sec8-3',
                    title: '图像生成',
                    items: [
                        { id: 'item831', title: '扩散模型原理' },
                        { id: 'item832', title: 'Stable Diffusion' },
                        { id: 'item833', title: 'ControlNet' },
                        { id: 'item834', title: '实战应用' }
                    ]
                },
                {
                    id: 'sec8-4',
                    title: '视频与音频',
                    items: [
                        { id: 'item841', title: '视频生成' },
                        { id: 'item842', title: '语音合成' },
                        { id: 'item843', title: '音乐生成' },
                        { id: 'item844', title: '多模态融合' }
                    ]
                }
            ]
        },
        {
            id: 'ch9',
            title: 'AI工程化与MLOps',
            subchapters: [
                {
                    id: 'sec9-1',
                    title: 'MLOps基础',
                    items: [
                        { id: 'item911', title: 'MLOps概述' },
                        { id: 'item912', title: '实验管理' },
                        { id: 'item913', title: '模型版本控制' },
                        { id: 'item914', title: 'CI/CD for ML' }
                    ]
                },
                {
                    id: 'sec9-2',
                    title: '模型监控',
                    items: [
                        { id: 'item921', title: '性能监控' },
                        { id: 'item922', title: '数据漂移检测' },
                        { id: 'item923', title: 'A/B测试' },
                        { id: 'item924', title: '告警系统' }
                    ]
                },
                {
                    id: 'sec9-3',
                    title: '模型服务',
                    items: [
                        { id: 'item931', title: '服务架构' },
                        { id: 'item932', title: '负载均衡' },
                        { id: 'item933', title: '自动扩缩容' },
                        { id: 'item934', title: '成本优化' }
                    ]
                },
                {
                    id: 'sec9-4',
                    title: 'LLMOps',
                    items: [
                        { id: 'item941', title: 'LLMOps特点' },
                        { id: 'item942', title: '提示词管理' },
                        { id: 'item943', title: '评估流水线' },
                        { id: 'item944', title: '工具链集成' }
                    ]
                }
            ]
        }
    ]
};