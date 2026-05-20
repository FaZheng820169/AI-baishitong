export const ch3Data = {
    ch3: {
        title: '人工智能关键技术',
        subtitle: '核心技术',
        difficulty: 'intermediate',
        readTime: '70分钟',
        tags: ['机器学习', '深度学习'],
        content: `<h3>人工智能关键技术</h3>
<p>如果说第二章的数学是AI的"内功心法"，那么本章就是AI的"招式套路"。我们将从机器学习的基本范式出发，穿过深度学习的神经网络丛林，最终抵达现代AI的巅峰——Transformer架构。这三层知识构成了理解一切现代AI系统的完整阶梯。</p>

<h4>为什么这三块技术如此关键？</h4>
<p>机器学习提供了从数据中学习的通用框架；深度学习用多层神经网络实现了端到端的特征学习；Transformer则通过自注意力机制彻底改变了序列建模的方式——从GPT到Llama，从BERT到Vision Transformer，几乎所有2020年后的AI突破都建立在这三个基础之上。</p>

<h4>学习路线</h4>
<ol>
<li><strong>机器学习基础</strong> —— 建立监督/无监督/强化学习的认知框架，掌握经典算法和评估方法</li>
<li><strong>深度学习与神经网络</strong> —— 从感知机到CNN/RNN，理解深度网络的训练技术和经典架构</li>
<li><strong>Transformer架构</strong> —— 深入自注意力机制，理解编码器-解码器结构，这是理解GPT/BERT的钥匙</li>
</ol>

<h4>前置知识</h4>
<p>建议先完成第二章的数学基础（线性代数、概率论、微积分），尤其是矩阵乘法和梯度下降的概念。本章会大量使用这些知识。</p>

<h4>学习目标</h4>
<ul>
<li>区分监督学习、无监督学习和强化学习三种范式，能根据任务选择合适的算法</li>
<li>理解神经网络的前向传播和反向传播机制</li>
<li>掌握CNN、RNN的核心思想和适用场景</li>
<li>深入理解Transformer的自注意力机制，能够手写注意力计算过程</li>
<li>理解为什么Transformer取代了RNN成为主流架构</li>
</ul>`
    },
    'ch3-1': {
        title: '机器学习基础',
        subtitle: '基础',
        difficulty: 'intro',
        readTime: '25分钟',
        tags: ['机器学习', '算法'],
        content: `<h3>机器学习基础</h3>

<p>机器学习（Machine Learning，ML）是人工智能的核心——它不是手工编写规则，而是让计算机从数据中自动发现规律。Tom Mitchell 给出了最经典的定义：<strong>如果一个程序在任务T上的表现，随着经验E的增加而提升，那么这个程序就在学习。</strong></p>

<h4>1. 机器学习的三大范式</h4>

<p><strong>监督学习（Supervised Learning）</strong> —— 最主流的方式。训练数据包含输入和对应的正确答案（标签），模型学习从输入到输出的映射。</p>

<ul>
<li><strong>分类</strong>：预测离散类别。如垃圾邮件检测（是/否）、图像识别（猫/狗/鸟）</li>
<li><strong>回归</strong>：预测连续数值。如房价预测、股票价格、温度预测</li>
</ul>

<pre><code>from sklearn.linear_model import LogisticRegression, LinearRegression
from sklearn.datasets import make_classification, make_regression
from sklearn.model_selection import train_test_split

# 分类示例：逻辑回归
X_c, y_c = make_classification(n_samples=500, n_features=10, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X_c, y_c, test_size=0.2)
clf = LogisticRegression()
clf.fit(X_train, y_train)
print(f"分类准确率: {clf.score(X_test, y_test):.3f}")

# 回归示例：线性回归
X_r, y_r = make_regression(n_samples=500, n_features=5, noise=10, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X_r, y_r, test_size=0.2)
reg = LinearRegression()
reg.fit(X_train, y_train)
print(f"回归R^2: {reg.score(X_test, y_test):.3f}")
</code></pre>

<p><strong>无监督学习（Unsupervised Learning）</strong> —— 数据没有标签，模型需要自己发现数据的结构。</p>
<ul>
<li><strong>聚类</strong>：将相似的数据点分组。如用户分群、文档主题归类</li>
<li><strong>降维</strong>：减少特征数量同时保留关键信息。如数据可视化、去噪</li>
<li><strong>异常检测</strong>：识别与众不同的数据点。如欺诈检测、系统故障预警</li>
</ul>

<pre><code>from sklearn.cluster import KMeans
from sklearn.decomposition import PCA

# K-Means聚类
X = make_classification(n_samples=300, n_features=5, n_informative=3, random_state=42)[0]
kmeans = KMeans(n_clusters=3, random_state=42)
labels = kmeans.fit_predict(X)
print(f"聚类中心: {kmeans.cluster_centers_.shape}")

# PCA降维（5维 -> 2维可视化）
pca = PCA(n_components=2)
X_2d = pca.fit_transform(X)
print(f"降维后形状: {X_2d.shape}, 保留方差: {pca.explained_variance_ratio_.sum():.2%}")
</code></pre>

<p><strong>强化学习（Reinforcement Learning）</strong> —— 智能体与环境交互，通过试错学习最优策略。是AlphaGo、ChatGPT（RLHF阶段）背后的关键技术。</p>
<ul>
<li><strong>核心要素</strong>：状态（State）、动作（Action）、奖励（Reward）、策略（Policy）</li>
<li><strong>典型场景</strong>：游戏AI、机器人控制、推荐系统优化、LLM对齐</li>
</ul>

<h4>2. 经典算法图谱</h4>

<table>
<tr><th>算法</th><th>类型</th><th>核心思想</th><th>典型应用</th></tr>
<tr><td>线性回归</td><td>回归/监督</td><td>拟合一条直线最小化误差</td><td>趋势预测、价格估计</td></tr>
<tr><td>逻辑回归</td><td>分类/监督</td><td>Sigmoid函数输出概率</td><td>二分类、信用评分</td></tr>
<tr><td>决策树</td><td>分类+回归</td><td>树形分支规则做决策</td><td>可解释分类、特征重要性</td></tr>
<tr><td>随机森林</td><td>分类+回归</td><td>多棵决策树投票</td><td>通用分类器、金融风控</td></tr>
<tr><td>SVM</td><td>分类</td><td>寻找最大间隔超平面</td><td>文本分类、图像识别</td></tr>
<tr><td>K-Means</td><td>聚类/无监督</td><td>迭代分配点到最近中心</td><td>用户分群、图像压缩</td></tr>
<tr><td>PCA</td><td>降维/无监督</td><td>找数据方差最大的方向</td><td>数据可视化、特征提取</td></tr>
<tr><td>XGBoost</td><td>分类+回归</td><td>梯度提升决策树</td><td>Kaggle竞赛首选、表格数据</td></tr>
</table>

<h4>3. 模型评估：不只是准确率</h4>

<p>一个好的模型不仅要在训练集上表现好，更要在没见过的数据上表现好——这就是<strong>泛化能力</strong>。</p>

<p><strong>数据划分</strong>：</p>
<ul>
<li><strong>训练集（60-80%）</strong>：用于训练模型参数</li>
<li><strong>验证集（10-20%）</strong>：用于调参和选择模型</li>
<li><strong>测试集（10-20%）</strong>：仅用于最终评估，绝对不能用来调参</li>
</ul>

<p><strong>关键指标</strong>：</p>
<pre><code>
混淆矩阵：
                预测正     预测负
实际正          TP          FN
实际负          FP          TN

准确率 = (TP+TN) / Total          # 所有预测中正确的比例
精确率 = TP / (TP+FP)             # 预测为正的里面有多少真的为正
召回率 = TP / (TP+FN)             # 真正的正样本有多少被找到
F1值  = 2*P*R / (P+R)            # 精确率和召回率的调和平均
</code></pre>

<p><strong>过拟合 vs 欠拟合</strong>：</p>
<ul>
<li><strong>欠拟合</strong>：训练集和测试集表现都差 → 模型太简单，增加复杂度</li>
<li><strong>过拟合</strong>：训练集表现好但测试集差 → 模型记住了噪声，需要正则化或更多数据</li>
<li><strong>理想</strong>：训练集和测试集表现接近且都很好</li>
</ul>

<h4>小结</h4>
<ul>
<li>监督学习 = 有标签数据，无监督 = 无标签，强化学习 = 与环境交互</li>
<li>不能只看准确率，要根据场景选精确率/召回率/F1值</li>
<li>防止过拟合的三大法宝：更多数据、正则化、交叉验证</li>
</ul>`
    },
    'ch3-2': {
        title: '深度学习与神经网络',
        subtitle: '核心',
        difficulty: 'intermediate',
        readTime: '25分钟',
        tags: ['深度学习', '神经网络'],
        content: `<h3>深度学习与神经网络</h3>

<p>深度学习（Deep Learning）是机器学习的一个子集，使用多层神经网络自动学习数据的层次化特征表示。如果说传统机器学习需要人工设计特征，深度学习则让模型自己学习"什么特征是有用的"——这也是它如此强大的根本原因。</p>

<h4>1. 从感知机到深度网络</h4>

<p><strong>感知机（Perceptron）</strong> 是最简单的神经网络单元。它计算输入的加权和，然后通过激活函数输出：</p>
<pre><code>
output = activation(w1*x1 + w2*x2 + ... + wn*xn + b)
</code></pre>

<p>单个感知机只能解决线性可分问题（如AND、OR逻辑），但无法处理XOR。多层感知机（MLP）通过堆叠感知机层并引入非线性激活函数，可以拟合任意复杂函数——这是深度学习的理论基础（万能逼近定理）。</p>

<pre><code>import torch
import torch.nn as nn

# 一个简单的三层MLP
class SimpleMLP(nn.Module):
    def __init__(self, input_dim, hidden_dim, output_dim):
        super().__init__()
        self.layers = nn.Sequential(
            nn.Linear(input_dim, hidden_dim),   # 输入层 -> 隐藏层1
            nn.ReLU(),                            # 激活函数
            nn.Linear(hidden_dim, hidden_dim),   # 隐藏层1 -> 隐藏层2
            nn.ReLU(),                            # 激活函数
            nn.Linear(hidden_dim, output_dim)    # 隐藏层2 -> 输出层
        )
    
    def forward(self, x):
        return self.layers(x)

model = SimpleMLP(784, 256, 10)  # MNIST: 784输入 -> 10类别
print(f"参数量: {sum(p.numel() for p in model.parameters()):,}")
</code></pre>

<h4>2. 激活函数：引入非线性</h4>

<p>没有激活函数，多层网络等价于单层——因为线性变换的复合仍然是线性变换。激活函数是神经网络能够拟合非线性函数的关键。</p>

<table>
<tr><th>函数</th><th>公式</th><th>特点</th></tr>
<tr><td>Sigmoid</td><td>1/(1+e^(-x))</td><td>输出(0,1)，有梯度消失问题，现较少用</td></tr>
<tr><td>Tanh</td><td>(e^x-e^(-x))/(e^x+e^(-x))</td><td>输出(-1,1)，比Sigmoid好但仍会梯度消失</td></tr>
<tr><td><strong>ReLU</strong></td><td>max(0, x)</td><td>最常用！计算快，缓解梯度消失</td></tr>
<tr><td>GELU</td><td>x*Phi(x)</td><td>Transformer标配，比ReLU更平滑</td></tr>
<tr><td>Swish/SiLU</td><td>x*sigmoid(x)</td><td>LLaMA等最新模型使用</td></tr>
</table>

<p><strong>ReLU为什么这么重要？</strong> 因为它的梯度要么是0（x<0），要么是1（x>0），不存在像Sigmoid那样梯度趋近于0的问题。这使得深层网络的训练成为可能。</p>

<h4>3. CNN：图像处理的王者</h4>

<p><strong>卷积神经网络（CNN）</strong> 通过卷积核在图像上滑动，提取局部特征。核心操作：</p>
<ul>
<li><strong>卷积层</strong>：用可学习的滤波器扫描输入，检测边缘、纹理等特征</li>
<li><strong>池化层</strong>：下采样，降低计算量，增加平移不变性</li>
<li><strong>全连接层</strong>：将所有特征综合起来做最终分类</li>
</ul>

<pre><code>import torch.nn as nn

# 一个简单的CNN
class SimpleCNN(nn.Module):
    def __init__(self, num_classes=10):
        super().__init__()
        self.conv_layers = nn.Sequential(
            nn.Conv2d(3, 32, kernel_size=3, padding=1),  # 3通道->32通道
            nn.ReLU(),
            nn.MaxPool2d(2),                               # 下采样一半
            nn.Conv2d(32, 64, kernel_size=3, padding=1),  # 32->64通道
            nn.ReLU(),
            nn.MaxPool2d(2),                               # 再下采样一半
        )
        self.fc = nn.Linear(64 * 8 * 8, num_classes)     # 全连接分类
    
    def forward(self, x):
        # x: (batch, 3, 32, 32)
        x = self.conv_layers(x)   # -> (batch, 64, 8, 8)
        x = x.view(x.size(0), -1) # 拉直 -> (batch, 64*8*8)
        return self.fc(x)

model = SimpleCNN()
x = torch.randn(1, 3, 32, 32)
print(f"输入: {x.shape}, 输出: {model(x).shape}")
</code></pre>

<h4>4. RNN/LSTM：序列建模的经典方案</h4>

<p><strong>循环神经网络（RNN）</strong> 处理序列数据，每一步的输出不仅依赖当前输入，还依赖上一步的隐藏状态。但简单RNN存在<strong>梯度消失</strong>问题——序列较长时，前面的信息会"遗忘"。</p>

<p><strong>LSTM（长短期记忆网络）</strong> 通过门控机制（遗忘门、输入门、输出门）解决了这个问题，能够选择性地记住或遗忘信息。在Transformer出现前，LSTM是NLP领域的主流架构。</p>

<pre><code>import torch.nn as nn

# LSTM处理序列
lstm = nn.LSTM(input_size=128, hidden_size=256, num_layers=2, batch_first=True)
# 输入: (batch, seq_len, input_size)
x = torch.randn(4, 10, 128)  # 4个样本，每个10步，每步128维
output, (h_n, c_n) = lstm(x)
print(f"LSTM输出: {output.shape}")  # (4, 10, 256)
print(f"最后隐藏状态: {h_n.shape}") # (2, 4, 256)
</code></pre>

<h4>5. 训练深度网络的关键技术</h4>

<p><strong>反向传播（Backpropagation）</strong>：利用链式法则逐层计算梯度，从输出层反向传播到输入层。PyTorch的autograd自动完成这一过程。</p>

<p><strong>批量归一化（Batch Normalization）</strong>：对每一层的输入做归一化，使其均值为0、方差为1。效果：允许更大的学习率，加速收敛，减少对初始化的敏感度。</p>

<p><strong>Dropout</strong>：训练时随机"丢弃"一部分神经元（将其输出置0），强迫网络学习冗余表示，防止过拟合。推理时关闭Dropout。</p>

<pre><code># 一个包含BN和Dropout的现代MLP
modern_mlp = nn.Sequential(
    nn.Linear(784, 512),
    nn.BatchNorm1d(512),    # 批量归一化
    nn.ReLU(),
    nn.Dropout(0.3),         # 30%的神经元被随机丢弃
    nn.Linear(512, 256),
    nn.BatchNorm1d(256),
    nn.ReLU(),
    nn.Dropout(0.3),
    nn.Linear(256, 10)
)
</code></pre>

<h4>小结</h4>
<ul>
<li>激活函数引入非线性，ReLU是CNN标配，GELU是Transformer标配</li>
<li>CNN通过卷积提取空间特征，是视觉任务的核心架构</li>
<li>RNN/LSTM处理序列数据，但受限于串行计算和长程依赖</li>
<li>BN加速训练，Dropout防止过拟合，是现代网络的标配组件</li>
</ul>`
    },
    'ch3-3': {
        title: 'Transformer架构',
        subtitle: '核心',
        difficulty: 'intermediate',
        readTime: '25分钟',
        tags: ['Transformer', '注意力'],
        content: `<h3>Transformer架构</h3>

<p>2017年，Google发表了《Attention Is All You Need》，提出了Transformer架构。这篇论文不仅彻底改变了NLP领域，其影响力还扩展到了计算机视觉（Vision Transformer）、语音处理、多模态等几乎所有AI子领域。今天的大语言模型——GPT-4、Claude、Llama、Gemini——全部基于Transformer。</p>

<h4>1. 为什么需要Transformer？</h4>

<p>在Transformer之前，序列建模的主流方案是RNN/LSTM。但它们存在根本性缺陷：</p>
<ul>
<li><strong>串行计算</strong>：第t步的计算依赖第t-1步的结果，无法并行，训练极慢</li>
<li><strong>长程遗忘</strong>：即使LSTM，当序列长度超过一定阈值（~100步），信息传递也会衰减</li>
</ul>

<p>Transformer的核心洞察是：<strong>注意力机制可以一步到位地建模序列中任意两个位置的关系，完全不需要循环结构。</strong>这使得整个序列可以并行处理，训练速度大幅提升，且长程依赖不再是问题。</p>

<h4>2. 自注意力机制（Self-Attention）</h4>

<p>这是Transformer的灵魂。对于序列中的每个位置，自注意力计算它与所有其他位置的"相关度"，然后根据相关度加权聚合信息。</p>

<pre><code>
对于输入序列 X (n个词，每个d维):
  Q = X * W_Q    # Query: 我要查什么
  K = X * W_K    # Key:   我有什么
  V = X * W_V    # Value: 我的内容是什么

  Attention(Q, K, V) = softmax(Q * K^T / sqrt(d_k)) * V

步骤分解：
1. Q * K^T: 计算每对位置的"匹配分数"（n x n 矩阵）
2. /sqrt(d_k): 缩放防止梯度消失
3. softmax: 将分数归一化为概率（每行和为1）
4. * V: 按注意力权重聚合Value
</code></pre>

<pre><code>import torch
import torch.nn.functional as F

def self_attention(X, W_Q, W_K, W_V):
    """手写自注意力计算"""
    Q = X @ W_Q  # Query
    K = X @ W_K  # Key
    V = X @ W_V  # Value
    
    d_k = K.size(-1)
    scores = Q @ K.transpose(-2, -1) / (d_k ** 0.5)  # 缩放点积
    attn_weights = F.softmax(scores, dim=-1)           # 归一化
    output = attn_weights @ V                          # 加权聚合
    
    return output, attn_weights

# 模拟: 5个词，每个64维，注意力头维度32
X = torch.randn(5, 64)           # 5个词，每个64维
W_Q = torch.randn(64, 32)
W_K = torch.randn(64, 32)
W_V = torch.randn(64, 32)

output, weights = self_attention(X, W_Q, W_K, W_V)
print(f"输出: {output.shape}")        # (5, 32)
print(f"注意力权重: {weights.shape}")  # (5, 5) — 每个词对所有词的注意力
print(f"第一行注意力: {weights[0]}")   # 第一个词对其他词的关注度
</code></pre>

<h4>3. 多头注意力（Multi-Head Attention）</h4>

<p>单头注意力只能关注一种关系模式。多头注意力并行运行多组独立的注意力计算，让模型同时关注不同类型的关系——语法关系、语义关系、指代关系等。</p>

<pre><code>
MultiHead(Q, K, V) = Concat(head_1, head_2, ..., head_h) * W_O

每个 head_i = Attention(Q * W_Qi, K * W_Ki, V * W_Vi)

GPT-3: 96个头, LLaMA-7B: 32个头
</code></pre>

<p>直观理解：可以把每个注意力头看作一个"专家"，有的头擅长跟踪代词指代（"他"指的是"张三"），有的头擅长识别主谓关系，有的头擅长捕捉长程语义关联。</p>

<h4>4. 位置编码（Positional Encoding）</h4>

<p>因为Transformer没有循环结构，它不知道词的位置顺序。"我打你"和"你打我"在Transformer眼中如果没有位置信息，含义完全相同。</p>

<p>解决方案是给每个位置添加一个独特的编码向量：</p>
<ul>
<li><strong>正弦位置编码</strong>：原始Transformer使用正弦/余弦函数生成固定编码</li>
<li><strong>可学习位置编码</strong>：BERT、GPT将位置编码设为可学习参数</li>
<li><strong>RoPE（旋转位置编码）</strong>：LLaMA等最新模型使用，通过旋转矩阵编码相对位置，外推能力更强</li>
</ul>

<p>RoPE是目前最主流的方案，LLaMA、Qwen、Mistral等开源模型都在使用。它的核心优势是能够自然地处理比训练时更长的序列（长度外推）。</p>

<h4>5. Transformer架构全景</h4>

<p><strong>编码器（Encoder）</strong>：</p>
<pre><code>
输入 -> [多头自注意力 -> 残差连接+层归一化 -> FFN -> 残差+层归一化] x N层 -> 输出
</code></pre>
<p>编码器是双向的——每个位置可以看到所有其他位置。BERT使用的就是纯编码器架构，适合理解任务（分类、实体识别等）。</p>

<p><strong>解码器（Decoder）</strong>：</p>
<pre><code>
输入 -> [掩码多头自注意力 -> 残差+LN -> 交叉注意力 -> 残差+LN -> FFN -> 残差+LN] x N层 -> 输出
</code></pre>
<p>解码器是单向的（自回归）——每个位置只能看到之前的词。GPT系列使用的就是纯解码器架构，适合生成任务。这就是为什么GPT可以逐词生成文本。</p>

<pre><code>import torch.nn as nn

# PyTorch内置的Transformer组件
encoder_layer = nn.TransformerEncoderLayer(d_model=512, nhead=8, batch_first=True)
decoder_layer = nn.TransformerDecoderLayer(d_model=512, nhead=8, batch_first=True)

# BERT风格：纯Encoder
bert_like = nn.TransformerEncoder(encoder_layer, num_layers=6)

# GPT风格：纯Decoder（实际用nn.TransformerDecoder或自回归实现）
gpt_like = nn.TransformerDecoder(decoder_layer, num_layers=6)

x = torch.randn(2, 10, 512)  # batch=2, seq=10, dim=512

# Encoder: 双向，可以同时看整个序列
enc_out = bert_like(x)
print(f"Encoder输出: {enc_out.shape}")

# Decoder: 单向（自回归），t时刻只能看0..t
# 实际使用时需要加因果掩码(causal mask)
</code></pre>

<h4>6. Transformer为什么能Scale？</h4>

<p>Transformer的成功不仅在于架构设计，更在于它的<strong>可扩展性</strong>：</p>
<ul>
<li><strong>并行计算</strong>：没有循环依赖，整个序列可以同时处理 → GPU利用率极高</li>
<li><strong>Scaling Law</strong>：经验表明，模型大小、数据量和计算量越大，性能越强——且这个规律尚未看到天花板</li>
<li><strong>统一架构</strong>：同一个Transformer可以处理文本、图像、音频、代码——GPT-4o就是一个多模态Transformer</li>
</ul>

<p>OpenAI的GPT系列、Google的Gemini、Anthropic的Claude、Meta的LLaMA——它们架构相似，只是规模、训练数据和训练细节不同。理解了Transformer，你就理解了整个现代AI大厦的地基。</p>

<h4>小结</h4>
<ul>
<li>自注意力 = "每个词看所有词"，计算相关度后加权聚合</li>
<li>多头注意力 = 多个"专家"并行关注不同关系模式</li>
<li>位置编码 = 让Transformer知道词序（RoPE是当前主流）</li>
<li>Encoder是双向理解，Decoder是单向生成——GPT是Decoder-only</li>
<li>Scaling Law是Transformer统治AI世界的底层逻辑</li>
</ul>`
    }
};
