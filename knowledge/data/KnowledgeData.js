const KnowledgeData = {
  chapters: [
    {
      id: "ch0",
      title: "数学基础",
      icon: "fa-calculator",
      sections: [
        {
          id: "ch0-sec1",
          title: "线性代数",
          coreConcept: {
            text: "线性代数是AI的数学基石。向量、矩阵、张量是表示数据的基本方式。矩阵运算、特征值分解、奇异值分解是理解神经网络的关键。",
            whyImportant: "没有线性代数，就无法理解深度学习中的参数更新、梯度计算、卷积操作等核心概念。",
            oneSentence: "一句话：线性代数是AI的\"数学语言\"。"
          },
          videos: [
            {
              title: "3Blue1Brown 线性代数的本质",
              url: "https://www.bilibili.com/video/BV1ys411472E/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "最直观的线性代数可视化"
            },
            {
              title: "MIT 18.06 线性代数",
              url: "https://www.bilibili.com/video/BV1aU4y1e7s2/",
              platform: "bilibili",
              duration: "35集",
              description: "经典课程"
            }
          ],
          resources: [
            { title: "Linear Algebra Done Right", url: "https://linear.axler.net/", type: "book", description: "经典教材" },
            { title: "NumPy", url: "https://numpy.org/doc/", type: "docs", description: "Python线性代数" },
            { title: "矩阵计算", url: "https://book.douban.com/subject/26863810/", type: "book", description: "数值计算" }
          ],
          keywords: ["向量", "矩阵", "特征值", "张量", "SVD", "PCA", "行列式", "逆矩阵", "线性变换"]
        },
        {
          id: "ch0-sec2",
          title: "概率论与统计学",
          coreConcept: {
            text: "概率论是理解机器学习算法的核心。从贝叶斯定理到最大似然估计，从高斯分布到信息论，概率思维贯穿整个AI领域。",
            whyImportant: "机器学习本质上是从数据中学习概率分布，统计方法是评估模型性能的基础。",
            oneSentence: "一句话：概率论让AI能够\"推理\"和\"预测\"。"
          },
          videos: [
            {
              title: "可汗学院统计学",
              url: "https://www.bilibili.com/video/av7199273/",
              platform: "bilibili",
              duration: "85集",
              recommended: true,
              description: "系统讲解概率统计"
            },
            {
              title: "MIT 6.041 概率系统分析",
              url: "https://www.bilibili.com/video/BV1Zb4y1B726/",
              platform: "bilibili",
              duration: "系列",
              description: "MIT经典课程"
            }
          ],
          resources: [
            { title: "概率论与数理统计", url: "https://book.douban.com/subject/25829667/", type: "book", description: "盛骤教材" },
            { title: "Deep Learning Book Ch.3", url: "https://www.deeplearningbook.org/contents/prob.html", type: "book", description: "概率章节" },
            { title: "Statistical Learning", url: "https://www.statlearning.com/", type: "book", description: "统计学习" }
          ],
          keywords: ["概率", "统计", "贝叶斯", "分布", "MLE", "MAP", "假设检验", "置信区间", "信息论", "熵"]
        },
        {
          id: "ch0-sec3",
          title: "微积分与优化",
          coreConcept: {
            text: "微积分是理解深度学习训练过程的关键。梯度下降、链式法则、反向传播都建立在微积分基础之上。优化算法决定了模型训练的效率和效果。",
            whyImportant: "没有微积分，就无法理解模型是如何通过梯度下降学习的。",
            oneSentence: "一句话：微积分是AI的\"学习引擎\"。"
          },
          videos: [
            {
              title: "3Blue1Brown 微积分的本质",
              url: "https://www.bilibili.com/video/BV1qW411N7YU/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "直观理解微积分"
            },
            {
              title: "最优化理论与算法",
              url: "https://www.bilibili.com/video/BV1wD4y1o7AS/",
              platform: "bilibili",
              duration: "系列",
              description: "优化算法"
            }
          ],
          resources: [
            { title: "Calculus by Stewart", url: "https://www.stewartcalculus.com/", type: "book", description: "经典教材" },
            { title: "凸优化", url: "https://web.stanford.edu/~boyd/cvxbook/", type: "book", description: "Boyd凸优化" },
            { title: "Optimization for ML", url: "https://arxiv.org/abs/1405.4980", type: "paper", description: "优化综述" }
          ],
          keywords: ["微积分", "梯度下降", "优化", "反向传播", "Adam", "SGD", "牛顿法", "拉格朗日乘子"]
        }
      ]
    },
    {
      id: "ch1",
      title: "机器学习核心",
      icon: "fa-brain",
      sections: [
        {
          id: "ch1-sec1",
          title: "监督学习",
          coreConcept: {
            text: "监督学习是最常见的机器学习范式。给定输入-输出对（标签数据），模型学习从输入到输出的映射函数。分为分类（离散输出）和回归（连续输出）两大类。",
            whyImportant: "监督学习是解决实际问题最直接的方式，广泛应用于图像识别、语音识别、预测等领域。",
            oneSentence: "一句话：监督学习就是让AI从带标签的数据中学习规律。"
          },
          videos: [
            {
              title: "吴恩达 机器学习",
              url: "https://www.bilibili.com/video/BV1W34y1i7xK/",
              platform: "bilibili",
              duration: "113集",
              recommended: true,
              description: "最经典的ML入门课"
            },
            {
              title: "林轩田 机器学习基石",
              url: "https://www.bilibili.com/video/BV1Cx411c7AG/",
              platform: "bilibili",
              duration: "系列",
              description: "理论推导"
            }
          ],
          resources: [
            { title: "周志华 机器学习", url: "https://book.douban.com/subject/26708119/", type: "book", description: "西瓜书" },
            { title: "Scikit-learn", url: "https://scikit-learn.org/", type: "docs", description: "Python ML库" },
            { title: "Pattern Recognition", url: "https://www.microsoft.com/en-us/research/people/cmbishop/prml/", type: "book", description: "Bishop" }
          ],
          keywords: ["分类", "回归", "SVM", "决策树", "随机森林", "KNN", "逻辑回归", "线性回归", "朴素贝叶斯"]
        },
        {
          id: "ch1-sec2",
          title: "无监督学习",
          coreConcept: {
            text: "无监督学习处理没有标签的数据，目标是发现数据中的隐藏结构和模式。常见任务包括聚类（发现相似组）、降维（减少数据维度）、异常检测等。",
            whyImportant: "大部分真实世界的数据没有标签，无监督学习是挖掘数据价值的关键手段。",
            oneSentence: "一句话：无监督学习让AI自己发现数据中的规律。"
          },
          videos: [
            {
              title: "吴恩达 深度学习",
              url: "https://www.bilibili.com/video/BV164411m79z/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "无监督学习章节"
            },
            {
              title: "聚类算法详解",
              url: "https://www.bilibili.com/video/BV1bE411G7tX/",
              platform: "bilibili",
              duration: "系列",
              description: "K-means等"
            }
          ],
          resources: [
            { title: "PCA", url: "https://scikit-learn.org/stable/modules/decomposition.html", type: "docs", description: "主成分分析" },
            { title: "t-SNE", url: "https://lvdmaaten.github.io/tsne/", type: "link", description: "可视化" },
            { title: "UMAP", url: "https://umap-learn.readthedocs.io/", type: "docs", description: "流形学习" }
          ],
          keywords: ["聚类", "降维", "PCA", "K-means", "GMM", "异常检测", "EM算法", "DBSCAN", "层次聚类"]
        },
        {
          id: "ch1-sec3",
          title: "强化学习",
          coreConcept: {
            text: "强化学习是让智能体通过与环境交互来学习最优行为策略。智能体执行动作获得奖励，目标是最大化累积奖励。核心要素：状态、动作、奖励、策略。",
            whyImportant: "强化学习是实现自主决策的关键技术，在游戏、机器人、推荐系统等领域有广泛应用。",
            oneSentence: "一句话：强化学习就是让AI通过\"试错\"学会做出最优决策。"
          },
          videos: [
            {
              title: "李宏毅 强化学习",
              url: "https://www.bilibili.com/video/BV1XE411g7xP/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "台大经典课程"
            },
            {
              title: "David Silver 强化学习",
              url: "https://www.bilibili.com/video/BV1kb411d7V8/",
              platform: "bilibili",
              duration: "10集",
              description: "DeepMind课程"
            }
          ],
          resources: [
            { title: "Sutton RL Book", url: "http://incompleteideas.net/book/the-book-2nd.html", type: "book", description: "经典教材" },
            { title: "OpenAI Spinning Up", url: "https://spinningup.openai.com/", type: "link", description: "入门资源" },
            { title: "Stable Baselines3", url: "https://stable-baselines3.readthedocs.io/", type: "docs", description: "RL算法库" }
          ],
          keywords: ["强化学习", "策略", "DQN", "PPO", "SAC", "奖励", "价值函数", "策略梯度", "MDP"]
        },
        {
          id: "ch1-sec4",
          title: "集成学习",
          coreConcept: {
            text: "集成学习通过组合多个模型来提高预测性能。常见方法包括Bagging（如随机森林）、Boosting（如XGBoost）和Stacking。核心思想是\"三个臭皮匠，顶个诸葛亮\"。",
            whyImportant: "集成学习在竞赛和工业界被广泛应用，是提高模型性能的有效手段。",
            oneSentence: "一句话：集成学习就是\"团结就是力量\"。"
          },
          videos: [
            {
              title: "集成学习详解",
              url: "https://www.bilibili.com/video/BV1q74116735/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "Bagging、Boosting、Stacking"
            }
          ],
          resources: [
            { title: "XGBoost", url: "https://xgboost.readthedocs.io/", type: "docs", description: "极端梯度提升" },
            { title: "LightGBM", url: "https://lightgbm.readthedocs.io/", type: "docs", description: "轻量梯度提升" },
            { title: "CatBoost", url: "https://catboost.ai/", type: "link", description: "类别特征处理" }
          ],
          keywords: ["集成学习", "Bagging", "Boosting", "Stacking", "随机森林", "XGBoost", "LightGBM"]
        },
        {
          id: "ch1-sec5",
          title: "模型评估与选择",
          coreConcept: {
            text: "模型评估是衡量模型性能的关键步骤，包括准确率、精确率、召回率、F1-score、AUC等指标。模型选择涉及交叉验证、正则化、超参数调优。",
            whyImportant: "没有正确的评估，就无法判断模型的优劣，容易陷入过拟合或欠拟合。",
            oneSentence: "一句话：评估是AI的\"考试\"，选择是AI的\"决策\"。"
          },
          videos: [
            {
              title: "模型评估详解",
              url: "https://www.bilibili.com/video/BV1JZ4y1N7vg/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "评估指标与模型选择"
            }
          ],
          resources: [
            { title: "Scikit-learn评估", url: "https://scikit-learn.org/stable/modules/model_evaluation.html", type: "docs", description: "评估文档" },
            { title: "Optuna", url: "https://optuna.org/", type: "link", description: "超参数优化" },
            { title: "Weights & Biases", url: "https://wandb.ai/", type: "link", description: "实验追踪" }
          ],
          keywords: ["准确率", "精确率", "召回率", "F1-score", "AUC", "交叉验证", "正则化", "过拟合", "欠拟合"]
        },
        {
          id: "ch1-sec6",
          title: "数据预处理与特征工程",
          coreConcept: {
            text: "数据预处理是机器学习的第一步，包括数据清洗、缺失值处理、特征编码、标准化等。特征工程是从原始数据中提取有价值特征的过程。",
            whyImportant: "数据质量决定模型上限，好的特征工程能让简单模型取得好效果。",
            oneSentence: "一句话：数据预处理是AI的\"食材准备\"，特征工程是AI的\"烹饪技巧\"。"
          },
          videos: [
            {
              title: "数据预处理教程",
              url: "https://www.bilibili.com/video/BV1sb411i7aG/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "数据清洗与特征工程"
            }
          ],
          resources: [
            { title: "Pandas", url: "https://pandas.pydata.org/docs/", type: "docs", description: "数据处理" },
            { title: "Featuretools", url: "https://www.featuretools.com/", type: "link", description: "自动特征工程" },
            { title: "Feature Engineering", url: "https://www.oreilly.com/library/view/feature-engineering-for/9781491953235/", type: "book", description: "特征工程书籍" }
          ],
          keywords: ["数据清洗", "缺失值", "特征编码", "标准化", "归一化", "特征选择", "特征提取"]
        }
      ]
    },
    {
      id: "ch2",
      title: "深度学习架构",
      icon: "fa-network-wired",
      sections: [
        {
          id: "ch2-sec1",
          title: "神经网络基础",
          coreConcept: {
            text: "神经网络是模仿人脑神经元连接方式构建的计算模型。由输入层、隐藏层、输出层组成，通过非线性激活函数学习复杂模式。",
            whyImportant: "神经网络是深度学习的基础，是解决复杂AI任务的核心架构。",
            oneSentence: "一句话：神经网络是由许多简单计算单元组成的复杂系统。"
          },
          videos: [
            {
              title: "3Blue1Brown 神经网络",
              url: "https://www.bilibili.com/video/BV1bx411M7Zx/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "最直观的NN可视化"
            },
            {
              title: "吴恩达 深度学习工程师",
              url: "https://www.bilibili.com/video/BV16r4y1Y7jv/",
              platform: "bilibili",
              duration: "181集",
              description: "完整课程"
            }
          ],
          resources: [
            { title: "Neural Networks and Deep Learning", url: "http://neuralnetworksanddeeplearning.com/", type: "book", description: "免费书" },
            { title: "PyTorch", url: "https://pytorch.org/docs/", type: "docs", description: "框架" },
            { title: "Deep Learning Book", url: "https://www.deeplearningbook.org/", type: "book", description: "Goodfellow" }
          ],
          keywords: ["神经网络", "激活函数", "前向传播", "反向传播", "ReLU", "Sigmoid", "Tanh", "损失函数"]
        },
        {
          id: "ch2-sec2",
          title: "卷积神经网络(CNN)",
          coreConcept: {
            text: "CNN是专门处理网格状数据（如图像）的神经网络。通过卷积层提取局部特征，池化层降维，最后通过全连接层做出预测。",
            whyImportant: "CNN是计算机视觉的基石，几乎所有图像相关任务都离不开CNN。",
            oneSentence: "一句话：CNN让AI能够\"看懂\"图像。"
          },
          videos: [
            {
              title: "CS231n 计算机视觉",
              url: "https://www.bilibili.com/video/BV1nJ411z7fe/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "斯坦福课程"
            },
            { title: "吴恩达 CNN专题", url: "https://www.bilibili.com/video/BV16r4y1Y7jv/", platform: "bilibili", duration: "课程章节", description: "深度学习课程" }
          ],
          resources: [
            { title: "CS231n Notes", url: "https://cs231n.github.io/", type: "link", description: "课程笔记" },
            { title: "CNN Explainer", url: "https://poloclub.github.io/cnn-explainer/", type: "link", description: "交互式可视化" },
            { title: "torchvision", url: "https://pytorch.org/vision/stable/", type: "docs", description: "视觉库" }
          ],
          keywords: ["CNN", "卷积", "池化", "ResNet", "VGG", "计算机视觉", "感受野", "特征图", "迁移学习"]
        },
        {
          id: "ch2-sec3",
          title: "循环神经网络(RNN)",
          coreConcept: {
            text: "RNN是处理序列数据的神经网络。它有记忆机制，可以利用之前的信息处理当前输入。但存在梯度消失问题，难以处理长序列。",
            whyImportant: "RNN是处理时序数据的基础，在NLP、语音识别、时间序列预测中广泛应用。",
            oneSentence: "一句话：RNN让AI能够\"记住\"上下文。"
          },
          videos: [
            {
              title: "吴恩达 深度学习",
              url: "https://www.bilibili.com/video/BV16r4y1Y7jv/",
              platform: "bilibili",
              duration: "RNN章节",
              recommended: true,
              description: "RNN专题"
            },
            { title: "CS224n NLP", url: "https://www.bilibili.com/video/BV1pt411f7q3/", platform: "bilibili", duration: "系列", description: "斯坦福NLP" }
          ],
          resources: [
            { title: "Understanding LSTM", url: "https://colah.github.io/posts/2015-08-Understanding-LSTMs/", type: "link", description: "经典博客" },
            { title: "GRU vs LSTM", url: "https://d2l.ai/chapter_recurrent-modern/gru.html", type: "link", description: "对比分析" }
          ],
          keywords: ["RNN", "LSTM", "GRU", "序列模型", "梯度消失", "双向RNN", "时间步"]
        },
        {
          id: "ch2-sec4",
          title: "Transformer架构",
          coreConcept: {
            text: "Transformer是2017年提出的革命性架构，核心是自注意力机制。它能够并行处理序列，同时关注所有位置的信息，成为现代大语言模型的基础。",
            whyImportant: "Transformer解决了RNN的效率问题，是GPT、BERT等模型的核心。",
            oneSentence: "一句话：Transformer让AI能够\"读懂上下文\"。"
          },
          videos: [
            {
              title: "Transformer论文精读",
              url: "https://www.bilibili.com/video/BV1c4411d7jb/",
              platform: "bilibili",
              duration: "3集",
              recommended: true,
              description: "李沐老师论文精读"
            },
            { title: "复旦邱锡鹏 深度学习", url: "https://www.bilibili.com/video/BV13b4y1177W/", platform: "bilibili", duration: "系列", description: "国内经典课程" }
          ],
          resources: [
            { title: "Attention Is All You Need", url: "https://arxiv.org/abs/1706.03762", type: "paper", description: "必读论文" },
            { title: "The Illustrated Transformer", url: "https://jalammar.github.io/illustrated-transformer/", type: "tutorial", description: "图解教程" },
            { title: "Transformers Explained", url: "https://towardsdatascience.com/transformers-explained-visually", type: "tutorial", description: "可视化" }
          ],
          keywords: ["Transformer", "Attention", "自注意力", "GPT", "BERT", "多头注意力", "位置编码", "编码器", "解码器"]
        },
        {
          id: "ch2-sec5",
          title: "Diffusion扩散模型",
          coreConcept: {
            text: "Diffusion是图像生成的核心技术。通过逐步加噪和去噪的过程学习数据分布，能生成高质量图像。Stable Diffusion、DALL-E、Midjourney都基于此原理。",
            whyImportant: "Diffusion是AI绘画的基础，理解它才能掌握AI图像生成的原理。",
            oneSentence: "一句话：Diffusion就是\"以噪生图\"。"
          },
          videos: [
            {
              title: "Diffusion原理讲解",
              url: "https://www.bilibili.com/video/BV1rN4y1S7uF/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "扩散模型原理"
            },
            { title: "Stable Diffusion原理", url: "https://www.bilibili.com/video/BV1ej411M7pL/", platform: "bilibili", duration: "系列", description: "SD详解" }
          ],
          resources: [
            { title: "DDPM论文", url: "https://arxiv.org/abs/2006.11239", type: "paper", description: "扩散模型基础" },
            { title: "Stable Diffusion", url: "https://github.com/CompVis/stable-diffusion", type: "repo", description: "开源模型" },
            { title: "ControlNet", url: "https://github.com/lllyasviel/ControlNet", type: "repo", description: "可控生成" }
          ],
          keywords: ["Diffusion", "扩散模型", "图像生成", "Stable Diffusion", "AI绘画", "去噪", "噪声调度", "UNet"]
        },
        {
          id: "ch2-sec6",
          title: "迁移学习",
          coreConcept: {
            text: "迁移学习是将从一个任务学到的知识迁移到另一个相关任务的技术。通过利用预训练模型，能够在数据有限的情况下取得好效果。",
            whyImportant: "迁移学习大大降低了训练模型的门槛，是工业界应用的主流方式。",
            oneSentence: "一句话：迁移学习就是\"举一反三\"。"
          },
          videos: [
            {
              title: "迁移学习详解",
              url: "https://www.bilibili.com/video/BV1Tb411i7vK/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "迁移学习原理与应用"
            }
          ],
          resources: [
            { title: "Transfer Learning", url: "https://arxiv.org/abs/1808.08705", type: "paper", description: "迁移学习综述" },
            { title: "HuggingFace", url: "https://huggingface.co/", type: "link", description: "预训练模型库" },
            { title: "Model Zoo", url: "https://pytorch.org/hub/", type: "link", description: "PyTorch模型库" }
          ],
          keywords: ["迁移学习", "预训练", "微调", "特征提取", "领域自适应", "Few-shot"]
        }
      ]
    },
    {
      id: "ch3",
      title: "自然语言处理",
      icon: "fa-language",
      sections: [
        {
          id: "ch3-sec1",
          title: "NLP基础",
          coreConcept: {
            text: "自然语言处理（NLP）是让计算机理解和生成人类语言的技术。包括词法分析、句法分析、语义理解、情感分析等任务。",
            whyImportant: "NLP是AI与人类沟通的桥梁，在聊天机器人、机器翻译、文本分析等领域有广泛应用。",
            oneSentence: "一句话：NLP让AI能够\"听懂\"和\"说话\"。"
          },
          videos: [
            {
              title: "CS224n NLP",
              url: "https://www.bilibili.com/video/BV1pt411f7q3/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "斯坦福NLP课程"
            },
            { title: "李宏毅 NLP", url: "https://www.bilibili.com/video/BV1RE411g7rQ/", platform: "bilibili", duration: "系列", description: "台大课程" }
          ],
          resources: [
            { title: "Speech and Language Processing", url: "https://web.stanford.edu/~jurafsky/slp3/", type: "book", description: "NLP圣经" },
            { title: "spaCy", url: "https://spacy.io/", type: "link", description: "NLP库" },
            { title: "NLTK", url: "https://www.nltk.org/", type: "link", description: "自然语言工具包" }
          ],
          keywords: ["NLP", "词法分析", "句法分析", "语义理解", "情感分析", "命名实体识别", "依存分析"]
        },
        {
          id: "ch3-sec2",
          title: "词嵌入",
          coreConcept: {
            text: "词嵌入是将词语映射到低维向量空间的技术。Word2Vec、GloVe、BERT嵌入等方法能够捕捉词语的语义信息。",
            whyImportant: "词嵌入是现代NLP的基础，让计算机能够理解词语的含义和关系。",
            oneSentence: "一句话：词嵌入就是给词语\"数字化\"。"
          },
          videos: [
            {
              title: "Word2Vec详解",
              url: "https://www.bilibili.com/video/BV1Yx411g7aJ/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "词向量原理"
            }
          ],
          resources: [
            { title: "Word2Vec论文", url: "https://arxiv.org/abs/1301.3781", type: "paper", description: "经典论文" },
            { title: "GloVe", url: "https://nlp.stanford.edu/projects/glove/", type: "link", description: "词向量" },
            { title: "BERT Embedding", url: "https://huggingface.co/docs/transformers/model_doc/bert", type: "docs", description: "BERT嵌入" }
          ],
          keywords: ["词嵌入", "Word2Vec", "GloVe", "BERT", "Embedding", "语义相似", "词向量"]
        },
        {
          id: "ch3-sec3",
          title: "预训练语言模型",
          coreConcept: {
            text: "预训练语言模型是在海量文本上训练的通用语言模型。BERT、GPT、T5等模型通过预训练+微调的方式，在各种NLP任务上取得了突破。",
            whyImportant: "预训练语言模型是NLP领域的革命，开启了通用AI的新篇章。",
            oneSentence: "一句话：预训练模型就是AI的\"知识库\"。"
          },
          videos: [
            {
              title: "BERT详解",
              url: "https://www.bilibili.com/video/BV1RE411g7rQ/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "BERT原理"
            },
            { title: "GPT原理", url: "https://www.bilibili.com/video/BV1uT4y1P7CX/", platform: "bilibili", duration: "论文精读", description: "李沐老师" }
          ],
          resources: [
            { title: "BERT论文", url: "https://arxiv.org/abs/1810.04805", type: "paper", description: "必读论文" },
            { title: "GPT-3论文", url: "https://arxiv.org/abs/2005.14165", type: "paper", description: "里程碑" },
            { title: "T5论文", url: "https://arxiv.org/abs/1910.10683", type: "paper", description: "统一框架" }
          ],
          keywords: ["BERT", "GPT", "T5", "预训练", "微调", "掩码语言模型", "因果语言模型"]
        },
        {
          id: "ch3-sec4",
          title: "大语言模型",
          coreConcept: {
            text: "大语言模型（LLM）是基于Transformer架构、在海量文本上预训练的大型语言模型。通过预测下一个词学习语言规律，能理解和生成人类语言。",
            whyImportant: "LLM是当前AI革命的核心，是最强大的语言理解和生成工具。",
            oneSentence: "一句话：LLM就是一个超级\"语言大师\"。"
          },
          videos: [
            {
              title: "LLM科普",
              url: "https://www.bilibili.com/video/BV1f84y1g7j8/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "大语言模型"
            },
            { title: "李沐 LLM", url: "https://www.bilibili.com/video/BV1vM4y1m75T/", platform: "bilibili", duration: "系列", description: "论文精读" }
          ],
          resources: [
            { title: "LLM Survey", url: "https://arxiv.org/abs/2303.18223", type: "paper", description: "综述" },
            { title: "OpenAI API", url: "https://platform.openai.com/", type: "docs", description: "官方文档" },
            { title: "Anthropic Claude", url: "https://www.anthropic.com/claude", type: "link", description: "Claude" }
          ],
          keywords: ["LLM", "GPT", "Claude", "DeepSeek", "Qwen", "通义千问", "文心一言", "智能问答"]
        },
        {
          id: "ch3-sec5",
          title: "提示词工程",
          coreConcept: {
            text: "提示词工程是设计有效提示词的艺术和科学。通过精心设计的提示词，能显著提升AI模型的输出质量。",
            whyImportant: "好的提示词能让普通模型发挥出顶级性能，是使用AI最关键的技能之一。",
            oneSentence: "一句话：好的提示词是与AI沟通的\"翻译官\"。"
          },
          videos: [
            {
              title: "Prompt工程教程",
              url: "https://www.bilibili.com/video/BV1DZ421A7x5/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "提示词工程"
            }
          ],
          resources: [
            { title: "OpenAI Prompt指南", url: "https://platform.openai.com/docs/guides/prompt-engineering", type: "docs", description: "官方指南" },
            { title: "Prompt Engineering Guide", url: "https://www.promptingguide.ai/", type: "tutorial", description: "全面教程" },
            { title: "Learn Prompting", url: "https://learnprompting.org/", type: "course", description: "免费课程" }
          ],
          keywords: ["Prompt", "提示词", "思维链", "CoT", "Few-shot", "角色设定", "指令微调"]
        }
      ]
    },
    {
      id: "ch4",
      title: "计算机视觉",
      icon: "fa-eye",
      sections: [
        {
          id: "ch4-sec1",
          title: "CV基础",
          coreConcept: {
            text: "计算机视觉（CV）是让计算机理解和分析图像与视频的技术。包括图像分类、目标检测、图像分割、图像生成等任务。",
            whyImportant: "CV是AI感知世界的眼睛，在安防、医疗、自动驾驶等领域有广泛应用。",
            oneSentence: "一句话：CV让AI能够\"看见\"世界。"
          },
          videos: [
            {
              title: "CS231n 计算机视觉",
              url: "https://www.bilibili.com/video/BV1nJ411z7fe/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "斯坦福课程"
            },
            { title: "李沐 CV课程", url: "https://www.bilibili.com/video/BV1if4y1d7ob/", platform: "bilibili", duration: "系列", description: "动手学CV" }
          ],
          resources: [
            { title: "Computer Vision: Algorithms and Applications", url: "https://szeliski.org/Book/", type: "book", description: "CV圣经" },
            { title: "OpenCV", url: "https://docs.opencv.org/", type: "docs", description: "CV库" },
            { title: "torchvision", url: "https://pytorch.org/vision/stable/", type: "docs", description: "PyTorch视觉" }
          ],
          keywords: ["CV", "图像分类", "目标检测", "图像分割", "特征提取", "边缘检测", "图像滤波"]
        },
        {
          id: "ch4-sec2",
          title: "图像分类",
          coreConcept: {
            text: "图像分类是判断图像所属类别的任务。从早期的SIFT、HOG特征到现代的CNN，模型性能不断提升。",
            whyImportant: "图像分类是CV的基础任务，是理解更复杂视觉任务的第一步。",
            oneSentence: "一句话：图像分类就是让AI\"认出\"图片里是什么。"
          },
          videos: [
            {
              title: "图像分类详解",
              url: "https://www.bilibili.com/video/BV1sb411i7aG/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "图像分类算法"
            }
          ],
          resources: [
            { title: "ImageNet", url: "https://www.image-net.org/", type: "link", description: "图像数据集" },
            { title: "ResNet论文", url: "https://arxiv.org/abs/1512.03385", type: "paper", description: "残差网络" },
            { title: "EfficientNet", url: "https://arxiv.org/abs/1905.11946", type: "paper", description: "高效网络" }
          ],
          keywords: ["图像分类", "ResNet", "EfficientNet", "AlexNet", "VGG", "图像特征", "分类器"]
        },
        {
          id: "ch4-sec3",
          title: "目标检测",
          coreConcept: {
            text: "目标检测是在图像中定位并识别多个目标的任务。主流方法包括两阶段（Faster R-CNN）和单阶段（YOLO）方法。",
            whyImportant: "目标检测是自动驾驶、安防监控等应用的核心技术。",
            oneSentence: "一句话：目标检测就是让AI\"找出\"图片里的物体。"
          },
          videos: [
            {
              title: "目标检测详解",
              url: "https://www.bilibili.com/video/BV1Tb411i7vK/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "YOLO、Faster R-CNN"
            }
          ],
          resources: [
            { title: "YOLO", url: "https://github.com/ultralytics/yolov5", type: "repo", description: "YOLOv5" },
            { title: "Faster R-CNN", url: "https://arxiv.org/abs/1506.01497", type: "paper", description: "两阶段检测" },
            { title: "COCO", url: "https://cocodataset.org/", type: "link", description: "数据集" }
          ],
          keywords: ["目标检测", "YOLO", "Faster R-CNN", "SSD", "锚框", "边界框", "NMS"]
        },
        {
          id: "ch4-sec4",
          title: "图像分割",
          coreConcept: {
            text: "图像分割是将图像分成不同区域的任务。分为语义分割（同类像素归为一类）和实例分割（区分不同实例）。",
            whyImportant: "图像分割在医疗影像分析、自动驾驶等领域有重要应用。",
            oneSentence: "一句话：图像分割就是让AI\"画出\"物体的轮廓。"
          },
          videos: [
            {
              title: "图像分割详解",
              url: "https://www.bilibili.com/video/BV1RE411g7rQ/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "语义分割与实例分割"
            }
          ],
          resources: [
            { title: "U-Net", url: "https://arxiv.org/abs/1505.04597", type: "paper", description: "医学图像分割" },
            { title: "Mask R-CNN", url: "https://arxiv.org/abs/1703.06870", type: "paper", description: "实例分割" },
            { title: "Cityscapes", url: "https://www.cityscapes-dataset.com/", type: "link", description: "城市场景数据集" }
          ],
          keywords: ["图像分割", "语义分割", "实例分割", "U-Net", "Mask R-CNN", "FCN", "像素级分类"]
        },
        {
          id: "ch4-sec5",
          title: "多模态学习",
          coreConcept: {
            text: "多模态学习是同时处理多种数据类型（文本、图像、音频、视频）的技术。能让AI更好地理解和生成多模态内容。",
            whyImportant: "人类通过多种感官感知世界，多模态学习让AI更接近人类的感知能力。",
            oneSentence: "一句话：多模态学习让AI\"眼观六路，耳听八方\"。"
          },
          videos: [
            {
              title: "多模态AI解读",
              url: "https://www.bilibili.com/video/BV1r84y1y7G8/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "多模态模型"
            }
          ],
          resources: [
            { title: "GPT-4o", url: "https://openai.com/index/hello-gpt-4o/", type: "link", description: "OpenAI多模态" },
            { title: "Claude 3", url: "https://www.anthropic.com/index/claude-3", type: "link", description: "Anthropic多模态" },
            { title: "Gemini", url: "https://deepmind.google/technologies/gemini/", type: "link", description: "Google多模态" }
          ],
          keywords: ["多模态", "视觉语言模型", "CLIP", "BLIP", "VQA", "图文理解"]
        }
      ]
    },
    {
      id: "ch5",
      title: "推荐系统",
      icon: "fa-thumbs-up",
      sections: [
        {
          id: "ch5-sec1",
          title: "推荐系统基础",
          coreConcept: {
            text: "推荐系统是根据用户偏好推荐物品的技术。核心任务是预测用户对物品的评分或偏好。",
            whyImportant: "推荐系统是互联网产品的核心，在电商、视频、社交等领域有广泛应用。",
            oneSentence: "一句话：推荐系统就是AI的\"私人导购\"。"
          },
          videos: [
            {
              title: "推荐系统详解",
              url: "https://www.bilibili.com/video/BV1Sb411i7aG/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "推荐算法"
            }
          ],
          resources: [
            { title: "Recommender Systems Handbook", url: "https://www.springer.com/gp/book/9780387858203", type: "book", description: "推荐系统手册" },
            { title: "Surprise", url: "https://surpriselib.com/", type: "link", description: "推荐算法库" },
            { title: "RecSys", url: "https://recsys.acm.org/", type: "link", description: "推荐系统会议" }
          ],
          keywords: ["推荐系统", "协同过滤", "内容推荐", "混合推荐", "冷启动", "召回", "排序"]
        },
        {
          id: "ch5-sec2",
          title: "协同过滤",
          coreConcept: {
            text: "协同过滤是基于用户行为的推荐方法。分为基于用户的协同过滤（找相似用户）和基于物品的协同过滤（找相似物品）。",
            whyImportant: "协同过滤是推荐系统的经典方法，不需要物品特征信息。",
            oneSentence: "一句话：协同过滤就是\"物以类聚，人以群分\"。"
          },
          videos: [
            {
              title: "协同过滤详解",
              url: "https://www.bilibili.com/video/BV1Tb411i7vK/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "User-based vs Item-based"
            }
          ],
          resources: [
            { title: "Matrix Factorization", url: "https://datajobs.com/data-science-repo/Recommender-Systems-[Netflix].pdf", type: "paper", description: "矩阵分解" },
            { title: "ALS", url: "https://spark.apache.org/docs/latest/ml-collaborative-filtering.html", type: "docs", description: "交替最小二乘法" },
            { title: "SVD", url: "https://en.wikipedia.org/wiki/Singular_value_decomposition", type: "link", description: "奇异值分解" }
          ],
          keywords: ["协同过滤", "用户相似度", "物品相似度", "矩阵分解", "SVD", "ALS"]
        },
        {
          id: "ch5-sec3",
          title: "深度学习推荐",
          coreConcept: {
            text: "深度学习推荐系统利用神经网络学习复杂的用户-物品交互模式。包括FM、DeepFM、Wide&Deep、DIN等模型。",
            whyImportant: "深度学习推荐在工业界取得了巨大成功，是当前主流的推荐技术。",
            oneSentence: "一句话：深度学习推荐就是\"用神经网络做推荐\"。"
          },
          videos: [
            {
              title: "深度学习推荐系统",
              url: "https://www.bilibili.com/video/BV1RE411g7rQ/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "DeepFM、Wide&Deep"
            }
          ],
          resources: [
            { title: "Wide&Deep", url: "https://arxiv.org/abs/1606.07792", type: "paper", description: "Google论文" },
            { title: "DeepFM", url: "https://arxiv.org/abs/1703.04247", type: "paper", description: "深度因子分解机" },
            { title: "DIN", url: "https://arxiv.org/abs/1706.06978", type: "paper", description: "深度兴趣网络" }
          ],
          keywords: ["深度学习推荐", "Wide&Deep", "DeepFM", "DIN", "DIEN", "兴趣建模"]
        }
      ]
    },
    {
      id: "ch6",
      title: "时间序列分析",
      icon: "fa-clock",
      sections: [
        {
          id: "ch6-sec1",
          title: "时间序列基础",
          coreConcept: {
            text: "时间序列是按时间顺序排列的数据序列。时间序列分析包括趋势分析、季节性分析、预测等任务。",
            whyImportant: "时间序列分析在金融、气象、销售预测等领域有广泛应用。",
            oneSentence: "一句话：时间序列分析就是让AI\"预知未来\"。"
          },
          videos: [
            {
              title: "时间序列分析",
              url: "https://www.bilibili.com/video/BV1Sb411i7aG/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "时间序列基础"
            }
          ],
          resources: [
            { title: "Forecasting: Principles and Practice", url: "https://otexts.com/fpp3/", type: "book", description: "时间序列预测" },
            { title: "Statsmodels", url: "https://www.statsmodels.org/stable/index.html", type: "docs", description: "统计模型库" },
            { title: "Prophet", url: "https://facebook.github.io/prophet/", type: "link", description: "Facebook预测工具" }
          ],
          keywords: ["时间序列", "趋势", "季节性", "ARIMA", "SARIMA", "预测", "平稳性"]
        },
        {
          id: "ch6-sec2",
          title: "深度学习时间序列",
          coreConcept: {
            text: "深度学习时间序列模型利用RNN、Transformer等架构处理时间序列数据。包括LSTM、GRU、Temporal Fusion Transformer等。",
            whyImportant: "深度学习能捕捉复杂的时间模式，在许多预测任务上超越传统方法。",
            oneSentence: "一句话：深度学习时间序列就是\"用神经网络预测未来\"。"
          },
          videos: [
            {
              title: "深度学习时间序列",
              url: "https://www.bilibili.com/video/BV1Tb411i7vK/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "LSTM时间序列"
            }
          ],
          resources: [
            { title: "Temporal Fusion Transformer", url: "https://arxiv.org/abs/1912.09363", type: "paper", description: "时序Transformer" },
            { title: "PyTorch Forecasting", url: "https://pytorch-forecasting.readthedocs.io/", type: "docs", description: "PyTorch时序库" },
            { title: "DeepAR", url: "https://arxiv.org/abs/1704.04110", type: "paper", description: "深度自回归" }
          ],
          keywords: ["LSTM", "GRU", "Transformer", "时间序列预测", "TFT", "DeepAR"]
        }
      ]
    },
    {
      id: "ch7",
      title: "知识图谱",
      icon: "fa-project-diagram",
      sections: [
        {
          id: "ch7-sec1",
          title: "知识图谱基础",
          coreConcept: {
            text: "知识图谱是用图结构表示知识的技术。由实体和关系组成，能表示复杂的知识结构。",
            whyImportant: "知识图谱是AI理解世界的基础，在智能问答、推荐系统、语义搜索等领域有广泛应用。",
            oneSentence: "一句话：知识图谱就是AI的\"知识库\"。"
          },
          videos: [
            {
              title: "知识图谱详解",
              url: "https://www.bilibili.com/video/BV1RE411g7rQ/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "知识图谱基础"
            }
          ],
          resources: [
            { title: "Knowledge Graphs", url: "https://www.morganclaypool.com/doi/abs/10.2200/S00882ED1V01Y201807CS035", type: "book", description: "知识图谱书籍" },
            { title: "Neo4j", url: "https://neo4j.com/", type: "link", description: "图数据库" },
            { title: "RDF", url: "https://www.w3.org/RDF/", type: "link", description: "资源描述框架" }
          ],
          keywords: ["知识图谱", "实体", "关系", "图数据库", "RDF", "OWL", "知识表示"]
        },
        {
          id: "ch7-sec2",
          title: "知识图谱应用",
          coreConcept: {
            text: "知识图谱应用包括知识问答、语义搜索、推荐系统、智能推理等。能让AI更好地理解和推理知识。",
            whyImportant: "知识图谱是实现可解释AI的重要手段，能提高AI决策的透明度。",
            oneSentence: "一句话：知识图谱让AI\"知其然，也知其所以然\"。"
          },
          videos: [
            {
              title: "知识图谱应用",
              url: "https://www.bilibili.com/video/BV1Tb411i7vK/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "KG应用案例"
            }
          ],
          resources: [
            { title: "Wikidata", url: "https://www.wikidata.org/", type: "link", description: "维基数据" },
            { title: "DBpedia", url: "https://dbpedia.org/", type: "link", description: "DBpedia" },
            { title: "Schema.org", url: "https://schema.org/", type: "link", description: "结构化数据标记" }
          ],
          keywords: ["知识问答", "语义搜索", "推理", "知识补全", "实体链接", "关系抽取"]
        }
      ]
    },
    {
      id: "ch8",
      title: "工程实践与部署",
      icon: "fa-wrench",
      sections: [
        {
          id: "ch8-sec1",
          title: "模型部署",
          coreConcept: {
            text: "模型部署是将AI能力变成服务的关键步骤。涉及API开发、模型优化、量化、部署平台等技术。",
            whyImportant: "训练出好模型只是第一步，能高效部署才能产生实际价值。",
            oneSentence: "一句话：部署就是让AI\"上班服务\"。"
          },
          videos: [
            {
              title: "LLM部署实战",
              url: "https://www.bilibili.com/video/BV1eC4y1a7qZ/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "模型部署教程"
            }
          ],
          resources: [
            { title: "FastAPI", url: "https://fastapi.tiangolo.com/", type: "link", description: "API框架" },
            { title: "vLLM", url: "https://docs.vllm.ai/", type: "docs", description: "高吞吐推理" },
            { title: "Ollama", url: "https://ollama.com/", type: "link", description: "本地LLM" }
          ],
          keywords: ["部署", "API", "vLLM", "Ollama", "量化", "推理优化"]
        },
        {
          id: "ch8-sec2",
          title: "量化与推理优化",
          coreConcept: {
            text: "量化是将高精度模型转换为低精度的技术，能大幅减少模型大小和推理延迟。GGUF是目前流行的量化格式。",
            whyImportant: "量化让大模型能在消费级硬件上运行。",
            oneSentence: "一句话：量化让大模型\"瘦身\"。"
          },
          videos: [
            {
              title: "模型量化教程",
              url: "https://www.bilibili.com/video/BV1Ji421G7Q1/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "GGUF量化"
            }
          ],
          resources: [
            { title: "llama.cpp", url: "https://github.com/ggerganov/llama.cpp", type: "repo", description: "高效推理" },
            { title: "GGUF", url: "https://github.com/ggerganov/ggml", type: "repo", description: "量化格式" },
            { title: "AutoGPTQ", url: "https://github.com/AutoGPTQ/AutoGPTQ", type: "repo", description: "GPTQ量化" }
          ],
          keywords: ["量化", "GGUF", "llama.cpp", "INT4", "GPTQ", "FP16"]
        },
        {
          id: "ch8-sec3",
          title: "MLOps",
          coreConcept: {
            text: "MLOps是机器学习运维，涉及模型训练、部署、监控、更新的全流程管理。",
            whyImportant: "MLOps能让AI模型稳定可靠地运行在生产环境中。",
            oneSentence: "一句话：MLOps就是AI的\"运维工程师\"。"
          },
          videos: [
            {
              title: "MLOps详解",
              url: "https://www.bilibili.com/video/BV1RE411g7rQ/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "机器学习运维"
            }
          ],
          resources: [
            { title: "MLflow", url: "https://mlflow.org/", type: "link", description: "ML生命周期管理" },
            { title: "Weights & Biases", url: "https://wandb.ai/", type: "link", description: "实验追踪" },
            { title: "Kubeflow", url: "https://www.kubeflow.org/", type: "link", description: "K8s ML" }
          ],
          keywords: ["MLOps", "模型监控", "实验追踪", "模型版本", "CI/CD"]
        }
      ]
    },
    {
      id: "ch9",
      title: "AI安全与伦理",
      icon: "fa-shield-alt",
      sections: [
        {
          id: "ch9-sec1",
          title: "AI安全风险",
          coreConcept: {
            text: "AI系统存在多种安全风险：幻觉、偏见、对抗攻击、数据泄露等。理解这些风险是安全使用AI的前提。",
            whyImportant: "随着AI应用越来越广泛，安全问题变得越来越重要。",
            oneSentence: "一句话：安全是AI发展的底线。"
          },
          videos: [
            {
              title: "AI安全前沿",
              url: "https://www.bilibili.com/video/BV15A4m1N7gK/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "AI安全研究"
            }
          ],
          resources: [
            { title: "Center for AI Safety", url: "https://safe.ai/", type: "link", description: "AI安全中心" },
            { title: "FHI", url: "https://www.fhi.ox.ac.uk/", type: "link", description: "未来人类研究所" },
            { title: "AI Alignment", url: "https://www.alignmentforum.org/", type: "link", description: "对齐论坛" }
          ],
          keywords: ["AI安全", "幻觉", "偏见", "对抗攻击", "数据隐私", "对齐"]
        },
        {
          id: "ch9-sec2",
          title: "AI伦理与法规",
          coreConcept: {
            text: "AI伦理探讨AI应该如何被开发和使用，涉及公平性、透明度、问责制等问题。各国也在制定相关法规规范AI发展。",
            whyImportant: "技术发展需要伦理和法规的约束，才能确保AI造福人类。",
            oneSentence: "一句话：好的AI不仅要强大，还要善良。"
          },
          videos: [
            {
              title: "AI伦理与治理",
              url: "https://www.bilibili.com/video/BV1QZ421u7Wx/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "AI法规解读"
            }
          ],
          resources: [
            { title: "EU AI Act", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1120", type: "link", description: "欧盟AI法案" },
            { title: "中国生成式AI法规", url: "http://www.cac.gov.cn/2023-07/13/c_1690898327028587.htm", type: "link", description: "中国法规" },
            { title: "OECD AI Principles", url: "https://www.oecd.org/ai/AI-principles.htm", type: "link", description: "OECD原则" }
          ],
          keywords: ["伦理", "法规", "EU AI Act", "负责任AI", "公平性", "透明度"]
        },
        {
          id: "ch9-sec3",
          title: "可解释AI",
          coreConcept: {
            text: "可解释AI是让AI决策过程透明可理解的技术。包括特征重要性分析、注意力可视化、模型解释方法等。",
            whyImportant: "可解释性是建立AI信任的关键，也是监管要求。",
            oneSentence: "一句话：可解释AI让AI\"知其然，也知其所以然\"。"
          },
          videos: [
            {
              title: "可解释AI",
              url: "https://www.bilibili.com/video/BV1Tb411i7vK/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "XAI"
            }
          ],
          resources: [
            { title: "SHAP", url: "https://shap.readthedocs.io/", type: "docs", description: "SHAP值" },
            { title: "LIME", url: "https://github.com/marcotcr/lime", type: "repo", description: "局部可解释性" },
            { title: "InterpretML", url: "https://interpret.ml/", type: "link", description: "解释库" }
          ],
          keywords: ["可解释AI", "XAI", "SHAP", "LIME", "特征重要性", "模型解释"]
        }
      ]
    },
    {
      id: "ch10",
      title: "前沿研究与未来",
      icon: "fa-rocket",
      sections: [
        {
          id: "ch10-sec1",
          title: "AGI通用人工智能",
          coreConcept: {
            text: "AGI是具备与人类同等智能水平的人工智能。能像人类一样思考、学习、执行各种任务。",
            whyImportant: "AGI是人类AI发展的终极目标，理解它有助于把握AI发展方向。",
            oneSentence: "一句话：AGI就是AI的\"终极形态\"。"
          },
          videos: [
            {
              title: "AGI科普",
              url: "https://www.bilibili.com/video/BV1xN4y1v7Yu/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "AGI概念解析"
            }
          ],
          resources: [
            { title: "AGI Wikipedia", url: "https://en.wikipedia.org/wiki/Artificial_general_intelligence", type: "link", description: "维基百科" },
            { title: "DeepMind", url: "https://deepmind.com/", type: "link", description: "DeepMind研究" },
            { title: "OpenAI", url: "https://openai.com/", type: "link", description: "OpenAI" }
          ],
          keywords: ["AGI", "通用人工智能", "强AI", "终极目标", "AI对齐"]
        },
        {
          id: "ch10-sec2",
          title: "AI Agent智能体",
          coreConcept: {
            text: "AI Agent是能自主感知、决策和行动的实体。能理解任务、规划步骤、调用工具、反思结果。",
            whyImportant: "Agent让AI从\"回答问题\"升级为\"完成任务\"，是迈向AGI的关键。",
            oneSentence: "一句话：Agent就是有\"行动力\"的AI。"
          },
          videos: [
            {
              title: "AI Agent实战",
              url: "https://www.bilibili.com/video/BV1M84y1k7tG/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "Agent开发"
            }
          ],
          resources: [
            { title: "AutoGen", url: "https://github.com/microsoft/autogen", type: "repo", description: "微软框架" },
            { title: "CrewAI", url: "https://www.crewai.com/", type: "link", description: "协作智能体" },
            { title: "LangGraph", url: "https://langchain-ai.github.io/langgraph/", type: "docs", description: "图结构Agent" }
          ],
          keywords: ["Agent", "智能体", "AutoGen", "CrewAI", "工具调用", "规划"]
        },
        {
          id: "ch10-sec3",
          title: "前沿研究方向",
          coreConcept: {
            text: "AI前沿研究方向众多，包括Agentic Workflow、Reasoning、Memory、世界模型、因果推断等。",
            whyImportant: "了解前沿方向能帮助你找到研究和创新的切入点。",
            oneSentence: "一句话：站在前沿才能引领未来。"
          },
          videos: [
            {
              title: "前沿研究解读",
              url: "https://www.bilibili.com/video/BV1DZ421L7uA/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "前沿方向分析"
            }
          ],
          resources: [
            { title: "arXiv", url: "https://arxiv.org/", type: "link", description: "论文预印本" },
            { title: "PapersWithCode", url: "https://paperswithcode.com/", type: "link", description: "论文与代码" },
            { title: "OpenReview", url: "https://openreview.net/", type: "link", description: "会议论文" }
          ],
          keywords: ["前沿研究", "Reasoning", "Memory", "世界模型", "因果推断", "推理"]
        },
        {
          id: "ch10-sec4",
          title: "因果推断",
          coreConcept: {
            text: "因果推断是从数据中推断因果关系的技术。不同于相关性分析，因果推断能回答\"如果...会怎样\"的问题。",
            whyImportant: "因果推断是AI从\"描述\"走向\"决策\"的关键，能帮助AI做出更可靠的预测和决策。",
            oneSentence: "一句话：因果推断让AI\"知其然，更知其所以然\"。"
          },
          videos: [
            {
              title: "因果推断入门",
              url: "https://www.bilibili.com/video/BV1Tb411i7vK/",
              platform: "bilibili",
              duration: "系列",
              recommended: true,
              description: "因果推断基础"
            }
          ],
          resources: [
            { title: "Causal Inference in Statistics", url: "https://www.wiley.com/en-us/Causal+Inference+in+Statistics%3A+A+Primer-p-9781119186847", type: "book", description: "因果推断入门" },
            { title: "DoWhy", url: "https://microsoft.github.io/dowhy/", type: "link", description: "因果推断库" },
            { title: "CausalML", url: "https://causalml.readthedocs.io/", type: "docs", description: "因果机器学习" }
          ],
          keywords: ["因果推断", "因果关系", "干预", "反事实", "因果效应", "Do-calculus"]
        }
      ]
    }
  ]
};

window.KnowledgeData = KnowledgeData;
