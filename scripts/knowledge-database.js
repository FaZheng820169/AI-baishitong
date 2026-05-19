/**
 * AI百事通 - AI知识数据库
 * 包含：基础知识、机器学习、深度学习、NLP、计算机视觉等
 * 最后更新：2026-05-05
 */

window.knowledgeDatabase = [
    // ==================== AI基础概念 ====================
    {
        id: 'ai-intro',
        title: '什么是人工智能？',
        category: '基础概念',
        categoryKey: 'intro',
        summary: '人工智能是计算机科学的一个分支，致力于创建能够执行通常需要人类智能的任务的系统。',
        content: '人工智能（Artificial Intelligence，简称AI）是研究、开发用于模拟、延伸和扩展人的智能的理论、方法、技术及应用系统的一门新技术科学。人工智能领域的研究包括机器人、语言识别、图像识别、自然语言处理和专家系统等。',
        difficulty: '入门',
        tags: ['AI基础', '定义', '概述'],
        readTime: '5分钟',
        featured: true
    },
    {
        id: 'ml-vs-ai',
        title: '机器学习与人工智能的区别',
        category: '基础概念',
        categoryKey: 'intro',
        summary: '机器学习是实现人工智能的一种方法，AI是更广泛的概念。',
        content: '人工智能是一个广泛的领域，包括所有使机器能够模拟人类智能的技术。而机器学习是实现AI的一种特定方法，它使用算法从数据中学习，而不是被明确编程。深度学习是机器学习的一个子集，使用神经网络来模拟人脑的工作方式。',
        difficulty: '入门',
        tags: ['机器学习', 'AI基础', '概念'],
        readTime: '8分钟',
        featured: true
    },
    {
        id: 'ai-history',
        title: '人工智能发展简史',
        category: '基础概念',
        categoryKey: 'intro',
        summary: '从1956年达特茅斯会议到今天，AI经历了多次繁荣与寒冬。',
        content: '人工智能的概念最早可以追溯到1956年的达特茅斯会议，这被认为是AI领域的诞生。此后AI经历了三次发展浪潮：1950-1970年代的符号AI、1980-1990年代的专家系统，以及2010年至今的深度学习革命。',
        difficulty: '入门',
        tags: ['历史', '发展', '里程碑'],
        readTime: '10分钟',
        featured: true
    },
    {
        id: 'ai-types',
        title: '人工智能的类型',
        category: '基础概念',
        categoryKey: 'intro',
        summary: '从弱AI到强AI，了解AI的不同层次。',
        content: '人工智能可以分为几个层次：弱AI（狭义AI）专注于特定任务，如语音助手；强AI（通用AI）具备人类级别的智能；超级AI则超越人类智能。目前我们所处的阶段主要是弱AI时代。',
        difficulty: '入门',
        tags: ['分类', '类型', 'AGI'],
        readTime: '6分钟',
        featured: false
    },
    // ==================== 机器学习 ====================
    {
        id: 'ml-intro',
        title: '机器学习入门指南',
        category: '机器学习',
        categoryKey: 'ml',
        summary: '从零开始学习机器学习的核心概念和算法。',
        content: '机器学习是一种数据分析技术，它使计算机系统能够从数据中学习并改进其性能，而无需被明确编程。核心概念包括监督学习、无监督学习、强化学习等。',
        difficulty: '入门',
        tags: ['机器学习', '入门', '基础'],
        readTime: '15分钟',
        featured: true
    },
    {
        id: 'supervised-learning',
        title: '监督学习详解',
        category: '机器学习',
        categoryKey: 'ml',
        summary: '最常用的机器学习范式，使用标注数据进行训练。',
        content: '监督学习是机器学习的一种范式，其中模型从标注数据中学习。标注数据是指每个训练样本都有对应的标签或输出。常见的监督学习任务包括分类和回归。',
        difficulty: '中级',
        tags: ['监督学习', '分类', '回归'],
        readTime: '20分钟',
        featured: true
    },
    {
        id: 'unsupervised-learning',
        title: '无监督学习入门',
        category: '机器学习',
        categoryKey: 'ml',
        summary: '从无标注数据中发现模式和结构。',
        content: '无监督学习是机器学习的一种范式，其中模型从未标注的数据中学习。常见的无监督学习任务包括聚类、降维和异常检测。K-means和PCA是最常用的无监督学习算法。',
        difficulty: '中级',
        tags: ['无监督学习', '聚类', '降维'],
        readTime: '18分钟',
        featured: true
    },
    {
        id: 'reinforcement-learning',
        title: '强化学习基础',
        category: '机器学习',
        categoryKey: 'ml',
        summary: '通过奖励机制学习最优行为策略。',
        content: '强化学习是一种机器学习范式，其中智能体通过与环境交互来学习。智能体执行动作并接收奖励或惩罚，目标是最大化长期奖励。AlphaGo是强化学习的经典应用。',
        difficulty: '高级',
        tags: ['强化学习', '奖励', '策略'],
        readTime: '25分钟',
        featured: true
    },
    {
        id: 'ml-algorithms',
        title: '常用机器学习算法汇总',
        category: '机器学习',
        categoryKey: 'ml',
        summary: '从线性回归到随机森林，全面了解主流ML算法。',
        content: '机器学习算法包括线性回归、逻辑回归、决策树、随机森林、支持向量机、朴素贝叶斯等。每种算法都有其适用场景和优缺点，选择合适的算法是机器学习项目成功的关键。',
        difficulty: '中级',
        tags: ['算法', '分类', '回归'],
        readTime: '30分钟',
        featured: false
    },
    // ==================== 深度学习 ====================
    {
        id: 'dl-intro',
        title: '深度学习入门',
        category: '深度学习',
        categoryKey: 'dl',
        summary: '深度学习是机器学习的一个分支，使用多层神经网络。',
        content: '深度学习是机器学习的一个子领域，使用人工神经网络来模拟人脑的工作方式。深度学习模型通常由多个层组成，可以自动从原始数据中学习特征表示。',
        difficulty: '中级',
        tags: ['深度学习', '神经网络', '入门'],
        readTime: '20分钟',
        featured: true
    },
    {
        id: 'neural-network',
        title: '神经网络基础',
        category: '深度学习',
        categoryKey: 'dl',
        summary: '了解神经网络的基本结构和工作原理。',
        content: '神经网络由神经元、层和连接组成。每个神经元接收输入，应用权重和激活函数，产生输出。神经网络通过反向传播算法进行训练，调整权重以最小化预测误差。',
        difficulty: '中级',
        tags: ['神经网络', '反向传播', '激活函数'],
        readTime: '25分钟',
        featured: true
    },
    {
        id: 'cnn',
        title: '卷积神经网络详解',
        category: '深度学习',
        categoryKey: 'dl',
        summary: '专门用于处理网格数据如图像的神经网络。',
        content: '卷积神经网络（CNN）是一种专门设计用于处理网格数据的神经网络。CNN使用卷积层、池化层和全连接层来提取空间特征。CNN在计算机视觉任务中取得了巨大成功。',
        difficulty: '高级',
        tags: ['CNN', '计算机视觉', '图像'],
        readTime: '30分钟',
        featured: true
    },
    {
        id: 'rnn',
        title: '循环神经网络入门',
        category: '深度学习',
        categoryKey: 'dl',
        summary: '处理序列数据的神经网络，如文本和时间序列。',
        content: '循环神经网络（RNN）是一种专门设计用于处理序列数据的神经网络。RNN具有记忆能力，可以利用先前的信息来处理当前输入。LSTM和GRU是改进的RNN变体。',
        difficulty: '高级',
        tags: ['RNN', '序列', 'LSTM'],
        readTime: '30分钟',
        featured: true
    },
    {
        id: 'transformer',
        title: 'Transformer架构详解',
        category: '深度学习',
        categoryKey: 'dl',
        summary: '革命性的架构，奠定了现代NLP的基础。',
        content: 'Transformer是2017年提出的一种新型神经网络架构，基于自注意力机制。Transformer是BERT、GPT等大语言模型的基础。其核心创新是多头注意力机制和位置编码。',
        difficulty: '高级',
        tags: ['Transformer', '注意力机制', 'NLP'],
        readTime: '40分钟',
        featured: true
    },
    // ==================== 自然语言处理 ====================
    {
        id: 'nlp-intro',
        title: '自然语言处理入门',
        category: '自然语言处理',
        categoryKey: 'nlp',
        summary: '让计算机理解和生成人类语言的技术。',
        content: '自然语言处理（NLP）是人工智能的一个分支，致力于使计算机能够理解、解释和生成人类语言。NLP应用包括机器翻译、情感分析、文本生成等。',
        difficulty: '入门',
        tags: ['NLP', '语言处理', '入门'],
        readTime: '15分钟',
        featured: true
    },
    {
        id: 'word-embedding',
        title: '词嵌入技术',
        category: '自然语言处理',
        categoryKey: 'nlp',
        summary: '将词语转换为向量表示的方法。',
        content: '词嵌入是将词语映射到低维向量空间的技术。Word2Vec、GloVe和FastText是常用的词嵌入方法。词嵌入捕捉了词语之间的语义关系。',
        difficulty: '中级',
        tags: ['词嵌入', 'Word2Vec', 'GloVe'],
        readTime: '20分钟',
        featured: true
    },
    {
        id: 'bert',
        title: 'BERT模型详解',
        category: '自然语言处理',
        categoryKey: 'nlp',
        summary: '基于Transformer的双向预训练模型。',
        content: 'BERT是Google于2018年提出的预训练语言模型。BERT使用双向Transformer进行预训练，可以理解上下文信息。BERT在各种NLP任务上取得了革命性的突破。',
        difficulty: '高级',
        tags: ['BERT', '预训练', 'NLP'],
        readTime: '35分钟',
        featured: true
    },
    {
        id: 'llm',
        title: '大语言模型入门',
        category: '自然语言处理',
        categoryKey: 'nlp',
        summary: 'GPT、LLaMA等大语言模型的原理与应用。',
        content: '大语言模型（LLM）是参数规模巨大的预训练语言模型。GPT、Claude、LLaMA等都是著名的大语言模型。LLM可以执行多种任务，包括对话、写作、编程等。',
        difficulty: '中级',
        tags: ['LLM', 'GPT', '大模型'],
        readTime: '25分钟',
        featured: true
    },
    {
        id: 'prompt-engineering',
        title: '提示词工程指南',
        category: '自然语言处理',
        categoryKey: 'nlp',
        summary: '如何编写有效的提示词来引导AI模型。',
        content: '提示词工程是设计和优化提示词的艺术和科学。好的提示词可以显著提高AI模型的性能。技巧包括清晰的指令、示例、角色设定等。',
        difficulty: '入门',
        tags: ['提示词', 'Prompt', '工程'],
        readTime: '20分钟',
        featured: true
    },
    // ==================== 计算机视觉 ====================
    {
        id: 'cv-intro',
        title: '计算机视觉入门',
        category: '计算机视觉',
        categoryKey: 'cv',
        summary: '让计算机"看见"和理解图像的技术。',
        content: '计算机视觉是人工智能的一个分支，致力于使计算机能够理解和分析图像和视频。计算机视觉应用包括图像分类、目标检测、图像分割等。',
        difficulty: '入门',
        tags: ['计算机视觉', 'CV', '图像'],
        readTime: '15分钟',
        featured: true
    },
    {
        id: 'image-classification',
        title: '图像分类详解',
        category: '计算机视觉',
        categoryKey: 'cv',
        summary: '识别图像中主要对象的技术。',
        content: '图像分类是计算机视觉的基本任务，目标是将图像分类到预定义的类别中。AlexNet、VGG、ResNet等是著名的图像分类模型。',
        difficulty: '中级',
        tags: ['图像分类', 'ResNet', 'CNN'],
        readTime: '25分钟',
        featured: true
    },
    {
        id: 'object-detection',
        title: '目标检测技术',
        category: '计算机视觉',
        categoryKey: 'cv',
        summary: '识别图像中多个对象并定位它们的位置。',
        content: '目标检测是计算机视觉的核心任务之一，不仅要识别对象类别，还要确定它们的位置。YOLO、Faster R-CNN、SSD是常用的目标检测算法。',
        difficulty: '高级',
        tags: ['目标检测', 'YOLO', 'Faster R-CNN'],
        readTime: '30分钟',
        featured: true
    },
    {
        id: 'image-generation',
        title: 'AI图像生成技术',
        category: '计算机视觉',
        categoryKey: 'cv',
        summary: '从文本描述生成图像的技术，如DALL-E、Stable Diffusion。',
        content: 'AI图像生成是近年来最令人兴奋的AI应用之一。扩散模型是当前最先进的图像生成技术。DALL-E、Midjourney、Stable Diffusion是著名的图像生成工具。',
        difficulty: '中级',
        tags: ['图像生成', '扩散模型', 'Stable Diffusion'],
        readTime: '25分钟',
        featured: true
    },
    // ==================== AI工程实践 ====================
    {
        id: 'data-preprocessing',
        title: '数据预处理指南',
        category: '工程实践',
        categoryKey: 'engineering',
        summary: '数据准备是机器学习项目中最重要的步骤。',
        content: '数据预处理包括数据清洗、特征工程、数据转换等步骤。高质量的数据比复杂的算法更重要。常见技术包括缺失值处理、标准化、归一化等。',
        difficulty: '入门',
        tags: ['数据预处理', '特征工程', '数据清洗'],
        readTime: '20分钟',
        featured: true
    },
    {
        id: 'model-training',
        title: '模型训练最佳实践',
        category: '工程实践',
        categoryKey: 'engineering',
        summary: '如何有效地训练机器学习模型。',
        content: '模型训练包括选择合适的算法、调整超参数、防止过拟合等。交叉验证、正则化、学习率调度是训练模型的关键技术。',
        difficulty: '中级',
        tags: ['模型训练', '超参数', '过拟合'],
        readTime: '25分钟',
        featured: true
    },
    {
        id: 'model-deployment',
        title: '模型部署与服务',
        category: '工程实践',
        categoryKey: 'engineering',
        summary: '将训练好的模型部署到生产环境。',
        content: '模型部署包括模型优化、API开发、容器化等步骤。TensorRT、ONNX是常用的模型优化工具。FastAPI、Flask是常用的API框架。',
        difficulty: '高级',
        tags: ['部署', 'API', '容器化'],
        readTime: '30分钟',
        featured: true
    },
    {
        id: 'ai-ethics',
        title: 'AI伦理与安全',
        category: '工程实践',
        categoryKey: 'engineering',
        summary: '负责任地开发和使用AI的重要性。',
        content: 'AI伦理包括算法偏见、数据隐私、透明度、安全性等问题。开发AI系统时需要考虑公平性、可解释性和安全性。',
        difficulty: '入门',
        tags: ['伦理', '安全', '偏见'],
        readTime: '15分钟',
        featured: true
    },
    // ==================== AI应用场景 ====================
    {
        id: 'ai-healthcare',
        title: 'AI在医疗领域的应用',
        category: '应用场景',
        categoryKey: 'applications',
        summary: 'AI如何改变医疗健康行业。',
        content: 'AI在医疗领域的应用包括疾病诊断、药物发现、医疗影像分析、个性化治疗等。AI可以帮助医生更准确地诊断疾病，加速药物研发过程。',
        difficulty: '入门',
        tags: ['医疗', '健康', '诊断'],
        readTime: '20分钟',
        featured: true
    },
    {
        id: 'ai-finance',
        title: 'AI在金融领域的应用',
        category: '应用场景',
        categoryKey: 'applications',
        summary: 'AI如何重塑金融服务。',
        content: 'AI在金融领域的应用包括风险评估、欺诈检测、量化交易、客户服务等。AI可以帮助金融机构提高效率、降低风险。',
        difficulty: '入门',
        tags: ['金融', '风控', '交易'],
        readTime: '20分钟',
        featured: true
    },
    {
        id: 'ai-education',
        title: 'AI在教育领域的应用',
        category: '应用场景',
        categoryKey: 'applications',
        summary: 'AI如何改变学习方式。',
        content: 'AI在教育领域的应用包括个性化学习、智能辅导、自动批改、教育数据分析等。AI可以为每个学生提供个性化的学习体验。',
        difficulty: '入门',
        tags: ['教育', '学习', '辅导'],
        readTime: '18分钟',
        featured: true
    },
    {
        id: 'ai-autonomous',
        title: '自动驾驶与AI',
        category: '应用场景',
        categoryKey: 'applications',
        summary: 'AI如何实现自动驾驶。',
        content: '自动驾驶依赖于计算机视觉、传感器融合、路径规划等AI技术。Waymo、Tesla、Cruise等公司正在开发自动驾驶技术。自动驾驶分为L1到L5五个级别。',
        difficulty: '中级',
        tags: ['自动驾驶', 'Waymo', 'Tesla'],
        readTime: '25分钟',
        featured: true
    }
];