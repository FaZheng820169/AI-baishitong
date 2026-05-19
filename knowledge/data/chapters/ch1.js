export const ch1Data = {
    ch1: {
        title: '了解AI与大模型',
        subtitle: '入门',
        difficulty: 'intro',
        readTime: '25分钟',
        tags: ['AI基础', '大模型'],
        content: `<h3>了解AI与大模型</h3>
<p>在开始使用和开发大模型之前，首先需要了解什么是人工智能和大语言模型。这一章将带你入门AI和大模型的精彩世界。</p>
<h4>学习目标</h4>
<ul>
<li>理解人工智能的基本概念和发展历程</li>
<li>掌握大语言模型的定义和核心特点</li>
<li>了解大模型的技术演进和关键里程碑</li>
<li>熟悉当前主流大模型的特点和适用场景</li>
</ul>
<h4>学习路径</h4>
<p>本章分为四个小节，按顺序学习效果最佳：</p>
<ol>
<li><strong>什么是人工智能</strong> - 奠定AI基础概念</li>
<li><strong>什么是大语言模型</strong> - 理解LLM的核心原理</li>
<li><strong>大模型发展历程</strong> - 了解技术演进脉络</li>
<li><strong>主流大模型介绍</strong> - 熟悉当前主流模型</li>
</ol>`
    },
    'ch1-1': {
        title: '什么是人工智能',
        subtitle: '入门',
        difficulty: 'intro',
        readTime: '10分钟',
        tags: ['AI基础', '定义'],
        content: `<h3>什么是人工智能</h3>
<p>人工智能（Artificial Intelligence，简称AI）是计算机科学的一个分支，旨在研究、开发用于模拟、延伸和扩展人的智能的理论、方法、技术及应用系统。</p>
<h4>人工智能的定义</h4>
<p>人工智能是使计算机系统能够执行通常需要人类智能的任务，如视觉感知、语音识别、决策制定和语言翻译等。</p>
<h4>人工智能的发展阶段</h4>
<ul>
<li><strong>弱人工智能（ANI）</strong> - 专注于单一任务，如语音识别、图像分类</li>
<li><strong>强人工智能（AGI）</strong> - 具备人类般通用智能，能执行各类智力任务</li>
<li><strong>超人工智能（ASI）</strong> - 在所有领域都超越人类智能</li>
</ul>
<h4>AI的主要应用领域</h4>
<ul>
<li><strong>自然语言处理</strong> - 聊天机器人、机器翻译、文本生成</li>
<li><strong>计算机视觉</strong> - 人脸识别、自动驾驶、医学影像分析</li>
<li><strong>推荐系统</strong> - 个性化推荐、内容分发</li>
<li><strong>游戏</strong> - 游戏AI、策略制定</li>
<li><strong>医疗健康</strong> - 辅助诊断、药物研发</li>
</ul>
<h4>AI的技术分类</h4>
<ul>
<li><strong>机器学习</strong> - 从数据中学习规律</li>
<li><strong>深度学习</strong> - 基于神经网络的机器学习</li>
<li><strong>强化学习</strong> - 通过与环境交互学习最优策略</li>
</ul>`
    },
    'ch1-2': {
        title: '什么是大语言模型',
        subtitle: '入门',
        difficulty: 'intro',
        readTime: '10分钟',
        tags: ['大模型', '定义'],
        content: `<h3>什么是大语言模型</h3>
<p>大语言模型（Large Language Model，简称LLM）是一种基于深度学习的人工智能模型，能够理解和生成人类语言。LLM是自然语言处理（NLP）领域的重大突破。</p>
<h4>大语言模型的核心特点</h4>
<ul>
<li><strong>大规模参数</strong> - 拥有数十亿甚至数万亿个可学习参数</li>
<li><strong>上下文理解</strong> - 能够理解长文本上下文，处理复杂对话</li>
<li><strong>多任务能力</strong> - 一个模型可以完成文本生成、问答、翻译等多种任务</li>
<li><strong>涌现能力</strong> - 展现出预训练中未明确编程的高级能力</li>
</ul>
<h4>LLM的工作原理</h4>
<p>大语言模型通过在海量文本数据上进行自监督学习，学习语言的统计规律和知识表示。训练时，模型学习预测下一个词或填充被掩码的词。</p>
<h4>LLM的能力边界</h4>
<ul>
<li><strong>文本生成</strong> - 写作、编程、创意内容</li>
<li><strong>理解推理</strong> - 问答、逻辑推理、数学计算</li>
<li><strong>多模态</strong> - 处理文本、图像、音频多种模态</li>
</ul>`
    },
    'ch1-3': {
        title: '大模型发展历程',
        subtitle: '入门',
        difficulty: 'intro',
        readTime: '10分钟',
        tags: ['大模型', '历史'],
        content: `<h3>大模型发展历程</h3>
<p>大语言模型的发展经历了多个重要阶段，从早期的词向量到如今的千亿参数模型。</p>
<h4>早期阶段（2013-2017）</h4>
<ul>
<li><strong>2013年</strong> - Word2Vec发布，词向量技术兴起</li>
<li><strong>2014年</strong> - GloVe发布，全局词向量方法</li>
<li><strong>2017年</strong> - Transformer架构论文发表</li>
</ul>
<h4>Transformer时代（2017-2019）</h4>
<ul>
<li><strong>2017年</strong> - Google发表"Attention Is All You Need"论文</li>
<li><strong>2018年</strong> - GPT-1发布，1.17亿参数</li>
<li><strong>2018年</strong> - BERT发布，双向预训练模型</li>
</ul>
<h4>GPT系列突破（2020-2022）</h4>
<ul>
<li><strong>2020年</strong> - GPT-3发布，1750亿参数</li>
<li><strong>2022年</strong> - ChatGPT发布，大模型进入大众视野</li>
</ul>
<h4>开源浪潮（2023年至今）</h4>
<ul>
<li><strong>2023年</strong> - LLaMA、LLaMA 2发布，开源大模型爆发</li>
<li><strong>2024年</strong> - 千亿参数模型普及，应用百花齐放</li>
</ul>`
    },
    'ch1-4': {
        title: '主流大模型介绍',
        subtitle: '入门',
        difficulty: 'intro',
        readTime: '12分钟',
        tags: ['大模型', '主流模型'],
        content: `<h3>主流大模型介绍</h3>
<p>目前有多个主流的大语言模型，各有特点和适用场景，选择合适的模型对应用开发至关重要。</p>
<h4>GPT系列（OpenAI）</h4>
<ul>
<li><strong>GPT-3.5</strong> - 1750亿参数，强大的少样本学习能力</li>
<li><strong>GPT-4</strong> - 多模态模型，支持文本和图像输入，推理能力更强</li>
<li><strong>GPT-4o</strong> - 最新版本，多模态能力更强大</li>
</ul>
<h4>开源大模型</h4>
<ul>
<li><strong>LLaMA/LLaMA 2</strong> - Meta开源，多种参数规模可选，研究和商用均可</li>
<li><strong>Mistral</strong> - 高效的开源模型，性能优异</li>
<li><strong>Qwen（通义千问）</strong> - 阿里巴巴开源，中文能力强</li>
</ul>
<h4>国内大模型</h4>
<ul>
<li><strong>文心一言</strong> - 百度开发，多模态能力</li>
<li><strong>通义千问</strong> - 阿里开发，开源+闭源都有</li>
<li><strong>智谱清言</strong> - 智谱AI，中文能力强</li>
<li><strong>讯飞星火</strong> - 科大讯飞，语音能力强</li>
</ul>`
    }
};