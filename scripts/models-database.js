/**
 * AI百事通 - AI模型数据库（30+模型）
 * 包含：企业模型、开源模型、多模态模型
 * 最后更新：2026-05-05
 */

window.aiModelDatabase = {
    enterpriseModels: [
        // ==================== OpenAI ====================
        {
            id: 'openai-gpt4',
            name: 'GPT-4',
            company: 'OpenAI',
            category: '大语言模型',
            releaseDate: '2023-03',
            parameters: '未公开（估计1.76T）',
            contextWindow: '128K tokens',
            capabilities: ['文本生成', '代码生成', '推理', '多语言', '图像理解（GPT-4V）'],
            pricing: {
                input: '$0.03/1K tokens',
                output: '$0.06/1K tokens'
            },
            apiEndpoint: 'https://api.openai.com/v1/chat/completions',
            website: 'https://openai.com/gpt-4',
            featured: true,
            rating: 4.9
        },
        {
            id: 'openai-gpt4-turbo',
            name: 'GPT-4 Turbo',
            company: 'OpenAI',
            category: '大语言模型',
            releaseDate: '2023-11',
            parameters: '未公开',
            contextWindow: '128K tokens',
            capabilities: ['文本生成', '代码生成', '知识库更新至2023年4月', 'JSON模式', '函数调用'],
            pricing: {
                input: '$0.01/1K tokens',
                output: '$0.03/1K tokens'
            },
            apiEndpoint: 'https://api.openai.com/v1/chat/completions',
            website: 'https://openai.com/gpt-4',
            featured: true,
            rating: 4.8
        },
        {
            id: 'openai-gpt4o',
            name: 'GPT-4o',
            company: 'OpenAI',
            category: '多模态大模型',
            releaseDate: '2024-05',
            parameters: '未公开',
            contextWindow: '128K tokens',
            capabilities: ['文本', '图像', '音频', '实时推理', '多语言'],
            pricing: {
                input: '$0.005/1K tokens',
                output: '$0.015/1K tokens'
            },
            apiEndpoint: 'https://api.openai.com/v1/chat/completions',
            website: 'https://openai.com/gpt-4o',
            featured: true,
            rating: 4.9
        },
        {
            id: 'openai-gpt3.5',
            name: 'GPT-3.5',
            company: 'OpenAI',
            category: '大语言模型',
            releaseDate: '2022-11',
            parameters: '175B',
            contextWindow: '16K tokens',
            capabilities: ['文本生成', '代码生成', '对话', '快速响应'],
            pricing: {
                input: '$0.0015/1K tokens',
                output: '$0.002/1K tokens'
            },
            apiEndpoint: 'https://api.openai.com/v1/chat/completions',
            website: 'https://openai.com/gpt-3.5',
            featured: false,
            rating: 4.5
        },
        {
            id: 'openai-dall-e3',
            name: 'DALL-E 3',
            company: 'OpenAI',
            category: '图像生成',
            releaseDate: '2023-09',
            capabilities: ['高质量图像生成', '文本到图像', '风格多样', '细节控制'],
            pricing: {
                standard: '$0.040/张（1024x1024）'
            },
            website: 'https://openai.com/dall-e-3',
            featured: true,
            rating: 4.7
        },
        {
            id: 'openai-whisper',
            name: 'Whisper',
            company: 'OpenAI',
            category: '语音识别',
            releaseDate: '2022-09',
            capabilities: ['多语言语音识别', '翻译', '语言识别'],
            pricing: {
                free: true
            },
            website: 'https://openai.com/whisper',
            featured: false,
            rating: 4.8
        },
        {
            id: 'openai-sora',
            name: 'Sora',
            company: 'OpenAI',
            category: '视频生成',
            releaseDate: '2024-02',
            capabilities: ['文本生成视频', '高质量', '60秒时长', '多镜头'],
            pricing: {
                preview: '内测中'
            },
            website: 'https://openai.com/sora',
            featured: true,
            rating: 4.9
        },
        
        // ==================== Anthropic ====================
        {
            id: 'anthropic-claude3-opus',
            name: 'Claude 3 Opus',
            company: 'Anthropic',
            category: '大语言模型',
            releaseDate: '2024-03',
            parameters: '未公开',
            contextWindow: '200K tokens',
            capabilities: ['深度推理', '长文档分析', '代码生成', '多语言', '图像理解'],
            pricing: {
                input: '$0.015/1K tokens',
                output: '$0.075/1K tokens'
            },
            website: 'https://www.anthropic.com/claude',
            featured: true,
            rating: 4.8
        },
        {
            id: 'anthropic-claude3-sonnet',
            name: 'Claude 3 Sonnet',
            company: 'Anthropic',
            category: '大语言模型',
            releaseDate: '2024-03',
            parameters: '未公开',
            contextWindow: '200K tokens',
            capabilities: ['平衡性能与成本', '长文档分析', '代码生成'],
            pricing: {
                input: '$0.003/1K tokens',
                output: '$0.015/1K tokens'
            },
            website: 'https://www.anthropic.com/claude',
            featured: true,
            rating: 4.7
        },
        {
            id: 'anthropic-claude3-haiku',
            name: 'Claude 3 Haiku',
            company: 'Anthropic',
            category: '大语言模型',
            releaseDate: '2024-03',
            parameters: '未公开',
            contextWindow: '200K tokens',
            capabilities: ['快速响应', '低成本', '轻量级任务'],
            pricing: {
                input: '$0.00025/1K tokens',
                output: '$0.00125/1K tokens'
            },
            website: 'https://www.anthropic.com/claude',
            featured: false,
            rating: 4.5
        },
        
        // ==================== Google ====================
        {
            id: 'google-gemini-ultra',
            name: 'Gemini Ultra',
            company: 'Google',
            category: '多模态大模型',
            releaseDate: '2023-12',
            parameters: '未公开',
            contextWindow: '32K tokens',
            capabilities: ['文本', '图像', '音频', '视频', '代码生成'],
            pricing: {
                preview: 'Bard免费使用'
            },
            website: 'https://deepmind.google/technologies/gemini/',
            featured: true,
            rating: 4.7
        },
        {
            id: 'google-gemini-pro',
            name: 'Gemini Pro',
            company: 'Google',
            category: '大语言模型',
            releaseDate: '2023-12',
            parameters: '未公开',
            contextWindow: '32K tokens',
            capabilities: ['文本生成', '代码生成', '推理', '多语言'],
            pricing: {
                free: '有限额免费'
            },
            apiEndpoint: 'https://ai.google.dev/docs',
            website: 'https://deepmind.google/technologies/gemini/',
            featured: true,
            rating: 4.6
        },
        {
            id: 'google-palm2',
            name: 'PaLM 2',
            company: 'Google',
            category: '大语言模型',
            releaseDate: '2023-05',
            parameters: '340B（估计）',
            contextWindow: '8K tokens',
            capabilities: ['文本生成', '代码生成', '多语言', '推理'],
            pricing: {
                free: 'Bard免费使用'
            },
            website: 'https://ai.google/discover/palm2',
            featured: false,
            rating: 4.5
        },
        
        // ==================== Meta ====================
        {
            id: 'meta-llama3-70b',
            name: 'Llama 3 (70B)',
            company: 'Meta',
            category: '开源大语言模型',
            releaseDate: '2024-04',
            parameters: '70B',
            contextWindow: '8K tokens',
            capabilities: ['开源', '商用许可', '多语言', '代码生成'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://llama.meta.com',
            featured: true,
            rating: 4.7
        },
        {
            id: 'meta-llama3-8b',
            name: 'Llama 3 (8B)',
            company: 'Meta',
            category: '开源大语言模型',
            releaseDate: '2024-04',
            parameters: '8B',
            contextWindow: '8K tokens',
            capabilities: ['开源', '轻量级', '边缘部署', '快速推理'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://llama.meta.com',
            featured: false,
            rating: 4.5
        },
        {
            id: 'meta-llama2-70b',
            name: 'Llama 2 (70B)',
            company: 'Meta',
            category: '开源大语言模型',
            releaseDate: '2023-07',
            parameters: '70B',
            contextWindow: '4K tokens',
            capabilities: ['开源', '商用许可', '对话优化'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://llama.meta.com/llama2',
            featured: false,
            rating: 4.4
        },
        
        // ==================== Mistral AI ====================
        {
            id: 'mistral-mixtral-8x7b',
            name: 'Mixtral 8x7B',
            company: 'Mistral AI',
            category: '开源大语言模型',
            releaseDate: '2023-12',
            parameters: '47B（激活13B）',
            contextWindow: '32K tokens',
            capabilities: ['开源', 'MoE架构', '多语言', '代码生成'],
            pricing: {
                free: '开源免费',
                api: '$0.0007/1K tokens'
            },
            website: 'https://mistral.ai/news/mixtral-of-experts/',
            featured: true,
            rating: 4.6
        },
        
        // ==================== 中国模型 ====================
        {
            id: 'baidu-ernie-4.0',
            name: '文心一言 4.0',
            company: '百度',
            category: '大语言模型',
            releaseDate: '2023-10',
            parameters: '未公开',
            contextWindow: '32K tokens',
            capabilities: ['中文优化', '多模态', '插件生态', '百度搜索集成'],
            pricing: {
                free: '有限额免费'
            },
            website: 'https://yiyan.baidu.com',
            featured: true,
            rating: 4.5
        },
        {
            id: 'alibaba-qwen-2.5-72b',
            name: '通义千问 2.5 (72B)',
            company: '阿里巴巴',
            category: '大语言模型',
            releaseDate: '2024-04',
            parameters: '72B',
            contextWindow: '32K tokens',
            capabilities: ['中文优化', '多语言', '代码生成', '开源版本'],
            pricing: {
                free: '有限额免费',
                api: '按量付费'
            },
            website: 'https://tongyi.aliyun.com',
            featured: true,
            rating: 4.6
        },
        {
            id: 'tencent-hunyuan',
            name: '腾讯混元',
            company: '腾讯',
            category: '大语言模型',
            releaseDate: '2023-09',
            parameters: '未公开（万亿级）',
            contextWindow: '32K tokens',
            capabilities: ['中文优化', '多模态', '腾讯生态集成'],
            pricing: {
                free: '有限额免费'
            },
            website: 'https://hunyuan.tencent.com',
            featured: false,
            rating: 4.4
        },
        {
            id: 'iflytek-spark-3.0',
            name: '讯飞星火 3.0',
            company: '科大讯飞',
            category: '大语言模型',
            releaseDate: '2023-09',
            parameters: '未公开',
            contextWindow: '8K tokens',
            capabilities: ['中文优化', '语音交互', '多模态'],
            pricing: {
                free: '有限额免费'
            },
            website: 'https://xinghuo.xfyun.cn',
            featured: false,
            rating: 4.3
        },
        {
            id: 'zhipu-chatglm3-6b',
            name: 'ChatGLM3-6B',
            company: '智谱AI',
            category: '开源大语言模型',
            releaseDate: '2023-10',
            parameters: '6B',
            contextWindow: '32K tokens',
            capabilities: ['开源', '中英双语', '轻量级', '本地部署'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/THUDM/ChatGLM3',
            featured: false,
            rating: 4.5
        },
        
        // ==================== 其他国际模型 ====================
        {
            id: 'cohere-command-r-plus',
            name: 'Command R+',
            company: 'Cohere',
            category: '大语言模型',
            releaseDate: '2024-04',
            parameters: '104B',
            contextWindow: '128K tokens',
            capabilities: ['长上下文', 'RAG优化', '企业级', '多语言'],
            pricing: {
                input: '$0.003/1K tokens',
                output: '$0.015/1K tokens'
            },
            website: 'https://cohere.com/command',
            featured: false,
            rating: 4.6
        },
        {
            id: 'inflection-pi',
            name: 'Pi',
            company: 'Inflection AI',
            category: '对话模型',
            releaseDate: '2023-05',
            parameters: '未公开',
            capabilities: ['情感智能', '对话', '个性化'],
            pricing: {
                free: '免费使用'
            },
            website: 'https://pi.ai',
            featured: false,
            rating: 4.4
        },
        
        // ==================== 代码专用模型 ====================
        {
            id: 'github-copilot',
            name: 'GitHub Copilot (Codex)',
            company: 'GitHub/OpenAI',
            category: '代码生成',
            releaseDate: '2021-10',
            capabilities: ['代码补全', '函数生成', '测试生成', '多语言'],
            pricing: {
                paid: '$10/月'
            },
            website: 'https://github.com/features/copilot',
            featured: true,
            rating: 4.7
        },
        {
            id: 'code-llama-70b',
            name: 'Code Llama (70B)',
            company: 'Meta',
            category: '代码生成',
            releaseDate: '2023-08',
            parameters: '70B',
            contextWindow: '16K tokens',
            capabilities: ['代码生成', '调试', '多语言', '开源'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/facebookresearch/codellama',
            featured: true,
            rating: 4.6
        },
        // ==================== 新增模型（扩展到50+） ====================
        {
            id: 'openai-gpt3',
            name: 'GPT-3',
            company: 'OpenAI',
            category: '大语言模型',
            releaseDate: '2020-06',
            parameters: '175B',
            contextWindow: '4K tokens',
            capabilities: ['文本生成', 'Few-shot学习', '零样本学习'],
            pricing: {
                input: '$0.0015/1K tokens',
                output: '$0.002/1K tokens'
            },
            apiEndpoint: 'https://api.openai.com/v1/completions',
            website: 'https://openai.com/gpt-3',
            featured: false,
            rating: 4.7
        },
        {
            id: 'openai-gpt35-turbo-instruct',
            name: 'GPT-3.5 Turbo Instruct',
            company: 'OpenAI',
            category: '大语言模型',
            releaseDate: '2023-08',
            parameters: '未公开',
            contextWindow: '4K tokens',
            capabilities: ['指令遵循', '文本生成', '低成本'],
            pricing: {
                input: '$0.0015/1K tokens',
                output: '$0.002/1K tokens'
            },
            apiEndpoint: 'https://api.openai.com/v1/completions',
            website: 'https://platform.openai.com/docs/models/gpt-3.5-turbo',
            featured: false,
            rating: 4.5
        },
        {
            id: 'anthropic-claude2',
            name: 'Claude 2',
            company: 'Anthropic',
            category: '大语言模型',
            releaseDate: '2023-07',
            parameters: '未公开',
            contextWindow: '100K tokens',
            capabilities: ['长文档分析', '安全对齐', '推理'],
            pricing: {
                input: '$0.008/1K tokens',
                output: '$0.024/1K tokens'
            },
            website: 'https://www.anthropic.com/claude',
            featured: false,
            rating: 4.6
        },
        {
            id: 'google-bard',
            name: 'Bard (Gemini Pro)',
            company: 'Google',
            category: '大语言模型',
            releaseDate: '2023-03',
            parameters: '未公开',
            contextWindow: '32K tokens',
            capabilities: ['文本生成', '搜索集成', '多语言'],
            pricing: {
                free: '免费使用'
            },
            website: 'https://bard.google.com',
            featured: false,
            rating: 4.4
        },
        {
            id: 'meta-llama3-405b',
            name: 'Llama 3 (405B)',
            company: 'Meta',
            category: '开源大语言模型',
            releaseDate: '2024-07',
            parameters: '405B',
            contextWindow: '128K tokens',
            capabilities: ['开源', '商用许可', '多语言', '代码生成'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://llama.meta.com',
            featured: true,
            rating: 4.8
        },
        {
            id: 'meta-llama3.1-405b',
            name: 'Llama 3.1 (405B)',
            company: 'Meta',
            category: '开源大语言模型',
            releaseDate: '2024-12',
            parameters: '405B',
            contextWindow: '128K tokens',
            capabilities: ['开源', '多模态', '长上下文', '代码生成'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://llama.meta.com/llama3.1',
            featured: true,
            rating: 4.9
        },
        {
            id: 'alibaba-qwen2.5-14b',
            name: '通义千问 2.5 (14B)',
            company: '阿里巴巴',
            category: '开源大语言模型',
            releaseDate: '2024-05',
            parameters: '14B',
            contextWindow: '32K tokens',
            capabilities: ['中文优化', '多语言', '代码生成', '开源版本'],
            pricing: {
                free: '有限额免费',
                api: '按量付费'
            },
            website: 'https://tongyi.aliyun.com',
            featured: false,
            rating: 4.5
        },
        {
            id: 'alibaba-qwen2.5-7b',
            name: '通义千问 2.5 (7B)',
            company: '阿里巴巴',
            category: '开源大语言模型',
            releaseDate: '2024-05',
            parameters: '7B',
            contextWindow: '32K tokens',
            capabilities: ['开源', '轻量级', '边缘部署', '快速推理'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://tongyi.aliyun.com',
            featured: false,
            rating: 4.4
        },
        {
            id: 'mistral-7b',
            name: 'Mistral 7B',
            company: 'Mistral AI',
            category: '开源大语言模型',
            releaseDate: '2023-09',
            parameters: '7B',
            contextWindow: '8K tokens',
            capabilities: ['开源', '轻量级', '高性能', '边缘部署'],
            pricing: {
                free: '开源免费',
                api: '$0.00025/1K tokens'
            },
            website: 'https://mistral.ai/news/announcing-mistral-7b',
            featured: false,
            rating: 4.6
        },
        {
            id: 'mistral-large',
            name: 'Mistral Large',
            company: 'Mistral AI',
            category: '大语言模型',
            releaseDate: '2024-02',
            parameters: '未公开',
            contextWindow: '32K tokens',
            capabilities: ['高性能', '多语言', '推理', '代码生成'],
            pricing: {
                input: '$0.008/1K tokens',
                output: '$0.024/1K tokens'
            },
            website: 'https://mistral.ai/news/mistral-large',
            featured: false,
            rating: 4.5
        },
        {
            id: 'codellama-34b',
            name: 'Code Llama (34B)',
            company: 'Meta',
            category: '代码生成',
            releaseDate: '2023-08',
            parameters: '34B',
            contextWindow: '16K tokens',
            capabilities: ['代码生成', '调试', '多语言', '开源'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/facebookresearch/codellama',
            featured: false,
            rating: 4.5
        },
        {
            id: 'codellama-13b',
            name: 'Code Llama (13B)',
            company: 'Meta',
            category: '代码生成',
            releaseDate: '2023-08',
            parameters: '13B',
            contextWindow: '16K tokens',
            capabilities: ['代码生成', '轻量级', '开源', '多语言'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/facebookresearch/codellama',
            featured: false,
            rating: 4.4
        },
        {
            id: 'baidu-ernie-3.0',
            name: '文心一言 3.0',
            company: '百度',
            category: '大语言模型',
            releaseDate: '2021-12',
            parameters: '260B+',
            contextWindow: '16K tokens',
            capabilities: ['中文优化', '知识增强', '多任务'],
            pricing: {
                free: '有限额免费'
            },
            website: 'https://yiyan.baidu.com',
            featured: false,
            rating: 4.4
        },
        {
            id: 'tencent-hunyuan-lite',
            name: '腾讯混元 Lite',
            company: '腾讯',
            category: '大语言模型',
            releaseDate: '2023-09',
            parameters: '未公开',
            contextWindow: '8K tokens',
            capabilities: ['轻量级', '低成本', '中文优化'],
            pricing: {
                free: '有限额免费'
            },
            website: 'https://hunyuan.tencent.com',
            featured: false,
            rating: 4.3
        },
        {
            id: 'iflytek-spark-1.0',
            name: '讯飞星火 1.0',
            company: '科大讯飞',
            category: '大语言模型',
            releaseDate: '2022-12',
            parameters: '未公开',
            contextWindow: '8K tokens',
            capabilities: ['中文优化', '语音交互'],
            pricing: {
                free: '有限额免费'
            },
            website: 'https://xinghuo.xfyun.cn',
            featured: false,
            rating: 4.2
        },
        {
            id: 'zhipu-chatglm2-6b',
            name: 'ChatGLM2-6B',
            company: '智谱AI',
            category: '开源大语言模型',
            releaseDate: '2023-06',
            parameters: '6B',
            contextWindow: '32K tokens',
            capabilities: ['开源', '中英双语', '轻量级', '本地部署'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/THUDM/ChatGLM2-6B',
            featured: false,
            rating: 4.4
        },
        {
            id: '01ai-yi-34b',
            name: '零一万物 Yi-34B',
            company: '零一万物',
            category: '开源大语言模型',
            releaseDate: '2023-11',
            parameters: '34B',
            contextWindow: '32K tokens',
            capabilities: ['开源', '中英双语', '推理', '代码生成'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/01-ai/Yi',
            featured: false,
            rating: 4.6
        },
        {
            id: 'minimax-abab6',
            name: 'MiniMax ABAB6',
            company: 'MiniMax',
            category: '大语言模型',
            releaseDate: '2023-08',
            parameters: '未公开',
            contextWindow: '32K tokens',
            capabilities: ['中文优化', '多模态', '长上下文'],
            pricing: {
                free: '有限额免费'
            },
            website: 'https://www.minimaxi.com',
            featured: false,
            rating: 4.3
        },
        {
            id: 'deepseek-coder-33b',
            name: 'DeepSeek Coder (33B)',
            company: '深度求索',
            category: '代码生成',
            releaseDate: '2023-10',
            parameters: '33B',
            contextWindow: '16K tokens',
            capabilities: ['代码生成', '开源', '多语言', '项目级生成'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/deepseek-ai/DeepSeek-Coder',
            featured: false,
            rating: 4.7
        },
        {
            id: 'deepseek-67b',
            name: 'DeepSeek (67B)',
            company: '深度求索',
            category: '大语言模型',
            releaseDate: '2024-01',
            parameters: '67B',
            contextWindow: '4K tokens',
            capabilities: ['开源', '推理', '数学', '代码生成'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/deepseek-ai/DeepSeek-LLM',
            featured: false,
            rating: 4.6
        },
        {
            id: 'openchat-3.5',
            name: 'OpenChat 3.5',
            company: 'OpenChat',
            category: '开源大语言模型',
            releaseDate: '2023-11',
            parameters: '70B',
            contextWindow: '8K tokens',
            capabilities: ['开源', '对话优化', '高性能', '轻量级'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/imonewei/OpenChat',
            featured: false,
            rating: 4.5
        },
        {
            id: 'yi-200k',
            name: 'Yi-200K',
            company: '零一万物',
            category: '大语言模型',
            releaseDate: '2024-01',
            parameters: '34B',
            contextWindow: '200K tokens',
            capabilities: ['长上下文', '开源', '中英双语'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/01-ai/Yi-200K',
            featured: false,
            rating: 4.7
        },
        {
            id: 'tigerbot-70b',
            name: 'TigerBot 70B',
            company: '虎博科技',
            category: '开源大语言模型',
            releaseDate: '2023-09',
            parameters: '70B',
            contextWindow: '8K tokens',
            capabilities: ['开源', '中英双语', '多任务', '插件生态'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/TigerResearch/TigerBot',
            featured: false,
            rating: 4.4
        },
        {
            id: 'cogvlmg-17b',
            name: 'CogVLM-G (17B)',
            company: '智谱AI',
            category: '多模态大模型',
            releaseDate: '2023-10',
            parameters: '17B',
            contextWindow: '16K tokens',
            capabilities: ['多模态', '图像理解', '开源', '中英双语'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/THUDM/CogVLM',
            featured: false,
            rating: 4.5
        },
        {
            id: 'internlm2-20b',
            name: 'InternLM2 (20B)',
            company: '上海AI Lab',
            category: '开源大语言模型',
            releaseDate: '2024-01',
            parameters: '20B',
            contextWindow: '200K tokens',
            capabilities: ['开源', '长上下文', '推理', '代码生成'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/InternLM/InternLM',
            featured: false,
            rating: 4.6
        },
        {
            id: 'xuanyuan-2.0',
            name: '轩辕 2.0',
            company: '度小满',
            category: '金融大语言模型',
            releaseDate: '2023-09',
            parameters: '176B',
            contextWindow: '8K tokens',
            capabilities: ['金融领域', '中文优化', '开源'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/Duxiaoman-DI/XuanYuan',
            featured: false,
            rating: 4.3
        },
        {
            id: 'chatlaw',
            name: 'ChatLaw',
            company: '北京大学',
            category: '法律大语言模型',
            releaseDate: '2023-06',
            parameters: '13B',
            contextWindow: '8K tokens',
            capabilities: ['法律领域', '中文优化', '开源'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/PKU-YuanGroup/ChatLaw',
            featured: false,
            rating: 4.4
        },
        {
            id: 'huatuo-7b',
            name: '华佗 7B',
            company: '中山大学',
            category: '医疗大语言模型',
            releaseDate: '2023-04',
            parameters: '7B',
            contextWindow: '8K tokens',
            capabilities: ['医疗领域', '中文优化', '开源'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/FreedomIntelligence/HuatuoGPT',
            featured: false,
            rating: 4.5
        },
        {
            id: 'falcon-40b',
            name: 'Falcon 40B',
            company: 'TII',
            category: '开源大语言模型',
            releaseDate: '2023-05',
            parameters: '40B',
            contextWindow: '2K tokens',
            capabilities: ['开源', '商用许可', '多语言'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://falconllm.tii.ae',
            featured: false,
            rating: 4.5
        },
        {
            id: 'mpt-7b',
            name: 'MPT-7B',
            company: 'MosaicML',
            category: '开源大语言模型',
            releaseDate: '2023-05',
            parameters: '7B',
            contextWindow: '8K tokens',
            capabilities: ['开源', '商用许可', '轻量级'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://www.mosaicml.com/blog/mpt-7b',
            featured: false,
            rating: 4.4
        },
        {
            id: 'starcoder',
            name: 'StarCoder',
            company: 'BigCode',
            category: '代码生成',
            releaseDate: '2023-05',
            parameters: '15.5B',
            contextWindow: '8K tokens',
            capabilities: ['代码生成', '开源', '多语言', 'IDE集成'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/bigcode-project/bigcode-starCoder',
            featured: false,
            rating: 4.6
        },
        {
            id: 'phi-3-mini',
            name: 'Phi-3 Mini',
            company: 'Microsoft',
            category: '开源大语言模型',
            releaseDate: '2024-05',
            parameters: '3.8B',
            contextWindow: '4K tokens',
            capabilities: ['开源', '轻量级', '推理', '边缘部署'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/microsoft/phi-3',
            featured: false,
            rating: 4.5
        },
        // ==================== 2024-2025 最新模型 ====================
        {
            id: 'openai-gpt4o-mini',
            name: 'GPT-4o Mini',
            company: 'OpenAI',
            category: '大语言模型',
            releaseDate: '2024-07',
            parameters: '未公开',
            contextWindow: '128K tokens',
            capabilities: ['文本生成', '代码生成', '多模态', '高性价比', '低延迟'],
            pricing: {
                input: '$0.00015/1K tokens',
                output: '$0.0006/1K tokens'
            },
            apiEndpoint: 'https://api.openai.com/v1/chat/completions',
            website: 'https://openai.com/gpt-4o-mini',
            featured: true,
            rating: 4.7
        },
        {
            id: 'openai-o1',
            name: 'OpenAI o1',
            company: 'OpenAI',
            category: '推理模型',
            releaseDate: '2024-09',
            parameters: '未公开',
            contextWindow: '200K tokens',
            capabilities: ['复杂推理', '数学', '编程', '科学', '思维链'],
            pricing: {
                input: '$0.015/1K tokens',
                output: '$0.06/1K tokens'
            },
            apiEndpoint: 'https://api.openai.com/v1/chat/completions',
            website: 'https://openai.com/o1',
            featured: true,
            rating: 4.8
        },
        {
            id: 'openai-o3-mini',
            name: 'OpenAI o3-mini',
            company: 'OpenAI',
            category: '推理模型',
            releaseDate: '2025-01',
            parameters: '未公开',
            contextWindow: '200K tokens',
            capabilities: ['推理', '编程', 'STEM', '低成本推理'],
            pricing: {
                input: '$0.0011/1K tokens',
                output: '$0.0044/1K tokens'
            },
            apiEndpoint: 'https://api.openai.com/v1/chat/completions',
            website: 'https://openai.com/o3-mini',
            featured: true,
            rating: 4.7
        },
        {
            id: 'anthropic-claude3.5-sonnet',
            name: 'Claude 3.5 Sonnet',
            company: 'Anthropic',
            category: '大语言模型',
            releaseDate: '2024-06',
            parameters: '未公开',
            contextWindow: '200K tokens',
            capabilities: ['文本生成', '代码生成', '推理', '多语言', '视觉理解'],
            pricing: {
                input: '$0.003/1K tokens',
                output: '$0.015/1K tokens'
            },
            apiEndpoint: 'https://api.anthropic.com/v1/messages',
            website: 'https://www.anthropic.com/claude',
            featured: true,
            rating: 4.9
        },
        {
            id: 'anthropic-claude3.5-haiku',
            name: 'Claude 3.5 Haiku',
            company: 'Anthropic',
            category: '大语言模型',
            releaseDate: '2024-10',
            parameters: '未公开',
            contextWindow: '200K tokens',
            capabilities: ['文本生成', '代码生成', '快速响应', '高性价比'],
            pricing: {
                input: '$0.0008/1K tokens',
                output: '$0.004/1K tokens'
            },
            apiEndpoint: 'https://api.anthropic.com/v1/messages',
            website: 'https://www.anthropic.com/claude',
            featured: false,
            rating: 4.6
        },
        {
            id: 'anthropic-claude-opus4',
            name: 'Claude Opus 4',
            company: 'Anthropic',
            category: '大语言模型',
            releaseDate: '2025-05',
            parameters: '未公开',
            contextWindow: '200K tokens',
            capabilities: ['深度推理', '代码生成', '多语言', '长文本分析', 'agent能力'],
            pricing: {
                input: '$0.015/1K tokens',
                output: '$0.075/1K tokens'
            },
            apiEndpoint: 'https://api.anthropic.com/v1/messages',
            website: 'https://www.anthropic.com/claude',
            featured: true,
            rating: 4.9
        },
        {
            id: 'google-gemini2-flash',
            name: 'Gemini 2.0 Flash',
            company: 'Google DeepMind',
            category: '多模态大模型',
            releaseDate: '2024-12',
            parameters: '未公开',
            contextWindow: '1M tokens',
            capabilities: ['多模态', '文本生成', '图像理解', '代码生成', '超长上下文'],
            pricing: {
                input: '$0.00015/1K tokens',
                output: '$0.0006/1K tokens'
            },
            apiEndpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash',
            website: 'https://deepmind.google/gemini',
            featured: true,
            rating: 4.8
        },
        {
            id: 'google-gemini2.5-pro',
            name: 'Gemini 2.5 Pro',
            company: 'Google DeepMind',
            category: '多模态大模型',
            releaseDate: '2025-03',
            parameters: '未公开',
            contextWindow: '1M tokens',
            capabilities: ['多模态', '深度推理', '代码生成', '超长上下文', 'agent能力'],
            pricing: {
                input: '$0.00125/1K tokens',
                output: '$0.01/1K tokens'
            },
            apiEndpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro',
            website: 'https://deepmind.google/gemini',
            featured: true,
            rating: 4.9
        },
        {
            id: 'deepseek-v3',
            name: 'DeepSeek-V3',
            company: 'DeepSeek（深度求索）',
            category: '大语言模型',
            releaseDate: '2024-12',
            parameters: '671B（MoE）',
            contextWindow: '128K tokens',
            capabilities: ['文本生成', '代码生成', '数学推理', '多语言', '开源'],
            pricing: {
                input: '$0.00014/1K tokens',
                output: '$0.00028/1K tokens'
            },
            apiEndpoint: 'https://api.deepseek.com/v1/chat/completions',
            website: 'https://deepseek.com',
            featured: true,
            rating: 4.8
        },
        {
            id: 'deepseek-r1',
            name: 'DeepSeek-R1',
            company: 'DeepSeek（深度求索）',
            category: '推理模型',
            releaseDate: '2025-01',
            parameters: '671B（MoE）',
            contextWindow: '128K tokens',
            capabilities: ['复杂推理', '数学', '编程', '思维链', '开源'],
            pricing: {
                input: '$0.00055/1K tokens',
                output: '$0.00219/1K tokens'
            },
            apiEndpoint: 'https://api.deepseek.com/v1/chat/completions',
            website: 'https://deepseek.com',
            featured: true,
            rating: 4.8
        },
        {
            id: 'qwen2.5-72b',
            name: 'Qwen 2.5 (72B)',
            company: '阿里云（通义）',
            category: '大语言模型',
            releaseDate: '2024-09',
            parameters: '72B',
            contextWindow: '128K tokens',
            capabilities: ['文本生成', '代码生成', '数学', '多语言', '开源'],
            pricing: {
                input: '$0.0005/1K tokens',
                output: '$0.002/1K tokens'
            },
            apiEndpoint: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
            website: 'https://tongyi.aliyun.com',
            featured: false,
            rating: 4.6
        },
        {
            id: 'qwen3',
            name: 'Qwen 3',
            company: '阿里云（通义）',
            category: '大语言模型',
            releaseDate: '2025-04',
            parameters: '未公开（MoE）',
            contextWindow: '256K tokens',
            capabilities: ['文本生成', '代码生成', '推理', '多模态', 'agent能力'],
            pricing: {
                input: '$0.0005/1K tokens',
                output: '$0.002/1K tokens'
            },
            apiEndpoint: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
            website: 'https://tongyi.aliyun.com',
            featured: true,
            rating: 4.7
        },
        {
            id: 'minimax-01',
            name: 'MiniMax-M1',
            company: 'MiniMax（稀宇科技）',
            category: '大语言模型',
            releaseDate: '2025-01',
            parameters: '未公开（MoE）',
            contextWindow: '4M tokens',
            capabilities: ['超长上下文', '文本生成', '代码生成', '多语言'],
            pricing: {
                input: '$0.0005/1K tokens',
                output: '$0.005/1K tokens'
            },
            apiEndpoint: 'https://api.minimax.chat/v1/text/chatcompletion_v2',
            website: 'https://www.minimax.io',
            featured: false,
            rating: 4.5
        },
        {
            id: 'grok-2',
            name: 'Grok-2',
            company: 'xAI',
            category: '大语言模型',
            releaseDate: '2024-08',
            parameters: '未公开',
            contextWindow: '128K tokens',
            capabilities: ['文本生成', '代码生成', '推理', '实时信息', '幽默'],
            pricing: {
                input: '$0.005/1K tokens',
                output: '$0.015/1K tokens'
            },
            apiEndpoint: 'https://api.x.ai/v1/chat/completions',
            website: 'https://x.ai/grok',
            featured: false,
            rating: 4.4
        },
        {
            id: 'grok-3',
            name: 'Grok-3',
            company: 'xAI',
            category: '大语言模型',
            releaseDate: '2025-02',
            parameters: '未公开',
            contextWindow: '1M tokens',
            capabilities: ['深度推理', '代码生成', '数学', '多模态理解'],
            pricing: {
                input: '$0.005/1K tokens',
                output: '$0.015/1K tokens'
            },
            apiEndpoint: 'https://api.x.ai/v1/chat/completions',
            website: 'https://x.ai/grok',
            featured: true,
            rating: 4.6
        },
        {
            id: 'llama4',
            name: 'Llama 4',
            company: 'Meta',
            category: '开源大语言模型',
            releaseDate: '2025-04',
            parameters: '未公开（MoE）',
            contextWindow: '1M tokens',
            capabilities: ['开源', '多模态', '文本生成', '代码生成', '推理'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://llama.meta.com',
            featured: true,
            rating: 4.7
        },
        {
            id: 'flux-pro',
            name: 'Flux.1 Pro',
            company: 'Black Forest Labs',
            category: '图像生成',
            releaseDate: '2024-08',
            parameters: '12B',
            contextWindow: '不适用',
            capabilities: ['文生图', '高画质', '文字渲染', '照片真实感'],
            pricing: {
                perImage: '$0.05/张'
            },
            apiEndpoint: 'https://api.bfl.ml/v1/flux-pro',
            website: 'https://blackforestlabs.ai',
            featured: false,
            rating: 4.7
        },
        {
            id: 'stable-diffusion3',
            name: 'Stable Diffusion 3',
            company: 'Stability AI',
            category: '图像生成',
            releaseDate: '2024-06',
            parameters: '8B',
            contextWindow: '不适用',
            capabilities: ['文生图', '开源', '高画质', '文字渲染', '多风格'],
            pricing: {
                free: '开源免费（非商用）'
            },
            website: 'https://stability.ai',
            featured: false,
            rating: 4.6
        },
        {
            id: 'hunyuan-video',
            name: '混元视频',
            company: '腾讯',
            category: '视频生成',
            releaseDate: '2024-12',
            parameters: '13B',
            contextWindow: '不适用',
            capabilities: ['文生视频', '开源', '高画质', '物理模拟'],
            pricing: {
                free: '开源免费'
            },
            website: 'https://github.com/Tencent/HunyuanVideo',
            featured: false,
            rating: 4.5
        },
        {
            id: 'suno-v4',
            name: 'Suno V4',
            company: 'Suno',
            category: '音乐生成',
            releaseDate: '2024-11',
            parameters: '未公开',
            contextWindow: '不适用',
            capabilities: ['AI作曲', '作词', '演唱', '多风格'],
            pricing: {
                subscription: '$10/月起'
            },
            website: 'https://suno.ai',
            featured: false,
            rating: 4.7
        },
        {
            id: 'elevenlabs-turbo',
            name: 'ElevenLabs Turbo v2.5',
            company: 'ElevenLabs',
            category: '语音合成',
            releaseDate: '2024-07',
            parameters: '未公开',
            contextWindow: '不适用',
            capabilities: ['文字转语音', '声音克隆', '多语言', '低延迟'],
            pricing: {
                subscription: '$5/月起'
            },
            apiEndpoint: 'https://api.elevenlabs.io/v1/text-to-speech',
            website: 'https://elevenlabs.io',
            featured: false,
            rating: 4.8
        },
        {
            id: 'mistral-large2',
            name: 'Mistral Large 2',
            company: 'Mistral AI',
            category: '大语言模型',
            releaseDate: '2024-07',
            parameters: '123B',
            contextWindow: '128K tokens',
            capabilities: ['文本生成', '代码生成', '多语言', '函数调用', 'JSON模式'],
            pricing: {
                input: '$0.003/1K tokens',
                output: '$0.009/1K tokens'
            },
            apiEndpoint: 'https://api.mistral.ai/v1/chat/completions',
            website: 'https://mistral.ai',
            featured: false,
            rating: 4.5
        }
    ]
};
