export const ch2Data = {
    ch2: {
        title: '人工智能基础',
        subtitle: '基础',
        difficulty: 'intro',
        readTime: '60分钟',
        tags: ['数学基础', 'AI基础'],
        content: `<h3>人工智能基础</h3>
<p>数学是人工智能和机器学习的语言。无论是理解神经网络的工作原理、设计损失函数、还是评估模型性能，都离不开扎实的数学基础。本章聚焦AI领域最核心的三块数学知识：线性代数、概率论与统计、微积分与优化。</p>

<h4>为什么数学对AI如此重要？</h4>
<p>人工智能的本质是从数据中学习规律。而数据需要用数学语言来描述——向量和矩阵表示数据，概率分布刻画不确定性，梯度下降驱动模型学习。不理解这些数学概念，就只能在"调包"层面使用AI工具，无法深入理解模型行为、调试训练问题或设计新的算法。</p>

<h4>学习路线建议</h4>
<p>三个小节的安排由浅入深：</p>
<ul>
<li><strong>线性代数</strong> —— 最基础，是数据表示和变换的语言</li>
<li><strong>概率论与统计</strong> —— 核心，是处理不确定性和评估模型的关键</li>
<li><strong>微积分与优化</strong> —— 进阶，理解模型如何"学习"的必经之路</li>
</ul>
<p>每个小节都配有Python代码示例，建议边学边实践。如果某部分觉得困难，可以先跳过，在实践中遇到问题时再回头查阅。</p>

<h4>学习目标</h4>
<ul>
<li>掌握向量、矩阵的基本运算及其在数据表示中的应用</li>
<li>理解概率分布、贝叶斯定理等核心统计概念</li>
<li>掌握梯度下降的原理和常见优化器</li>
<li>能够用NumPy实现基础的线性代数和梯度计算</li>
<li>理解这些数学知识在深度学习框架中的具体体现</li>
</ul>

<h4>前置知识</h4>
<p>建议具备高中水平的数学基础（函数、坐标系、基本代数）。如果你已经学过大学的线性代数和概率论课程，本章可以作为快速回顾。</p>

<h4>实践环境</h4>
<pre><code># 本章代码需要以下Python库
pip install numpy matplotlib scipy
</code></pre>`
    },
    'ch2-1': {
        title: '线性代数基础',
        subtitle: '基础',
        difficulty: 'intro',
        readTime: '25分钟',
        tags: ['数学', '线性代数'],
        content: `<h3>线性代数基础</h3>

<p>线性代数是机器学习的"第一语言"。在深度学习中，每一个输入样本、每一层网络的权重、每一次前向传播的中间结果，本质上都是向量或矩阵。掌握线性代数，你才能真正理解数据如何在神经网络中流动和变换。</p>

<h4>1. 向量：数据的基本单元</h4>

<p><strong>向量（Vector）</strong> 是一组有序的数字。在机器学习中，向量几乎无处不在：</p>
<ul>
<li>一个 28x28 的灰度图像可以被"拉直"成一个 784 维向量</li>
<li>一个英文单词经过 Word2Vec 嵌入后变成一个 300 维的稠密向量</li>
<li>一个用户的特征（年龄、收入、点击次数...）就是一个特征向量</li>
</ul>

<pre><code>import numpy as np

# 创建一个向量
v = np.array([1.5, 2.3, -0.7])
print(f"向量: {v}")
print(f"维度: {len(v)}")
print(f"L2范数(长度): {np.linalg.norm(v):.2f}")

# 向量基本运算
a = np.array([1, 2, 3])
b = np.array([4, 5, 6])
print(f"加法: {a + b}")           # [5 7 9]
print(f"数乘: {2 * a}")           # [2 4 6]
print(f"点积: {np.dot(a, b)}")   # 1*4 + 2*5 + 3*6 = 32
</code></pre>

<p><strong>点积（Dot Product）</strong> 是神经网络中最常用的运算之一。一个神经元本质上就是计算输入向量与权重向量的点积，再加上偏置。理解了点积，你就理解了神经网络的最基本计算单元。</p>

<h4>2. 矩阵：数据的二维组织</h4>

<p><strong>矩阵（Matrix）</strong> 是二维数组。在深度学习中，矩阵承担两个关键角色：</p>
<ul>
<li><strong>数据表示</strong>：一个批次（batch）的多个样本可以用矩阵表示，每一行是一个样本</li>
<li><strong>线性变换</strong>：权重矩阵将输入空间映射到输出空间</li>
</ul>

<pre><code>import numpy as np

# 创建一个3x3矩阵
W = np.array([[0.1, 0.2, 0.3],
              [0.4, 0.5, 0.6],
              [0.7, 0.8, 0.9]])

# 矩阵与向量相乘 —— 这就是神经网络的一层
x = np.array([1.0, 2.0, 3.0])  # 输入向量
h = W @ x  # 等价于 np.dot(W, x)
print(f"W @ x = {h}")
# 结果: [1.4, 3.2, 5.0]

# 批量处理 —— 多个样本同时计算
X = np.array([[1, 2, 3],
              [4, 5, 6],
              [7, 8, 9]])  # 3个样本，每个3维
H = X @ W.T  # 样本在行，权重转置后右乘
print(f"批量输出形状: {H.shape}")  # (3, 3)
</code></pre>

<p><strong>为什么用矩阵乘法？</strong> 现代GPU就是为大规模矩阵运算而设计的。一个全连接层的前向传播，本质上就是 <code>output = input @ weight.T + bias</code>，这正是GPU最擅长的事情——在极短时间内完成万亿次矩阵乘法。英伟达的CUDA生态就是建立在这个基础之上。</p>

<h4>3. 张量：高维数组</h4>

<p><strong>张量（Tensor）</strong> 是向量和矩阵的推广。PyTorch 的名字就是 "Py" + "Torch"（张量计算库）——可见张量在深度学习中的核心地位。</p>

<table>
<tr><th>维度</th><th>名称</th><th>示例</th></tr>
<tr><td>0阶</td><td>标量 (Scalar)</td><td>一个损失值: 0.523</td></tr>
<tr><td>1阶</td><td>向量 (Vector)</td><td>一个词嵌入: [0.1, -0.3, ...]</td></tr>
<tr><td>2阶</td><td>矩阵 (Matrix)</td><td>一张灰度图: 28x28</td></tr>
<tr><td>3阶</td><td>3D张量</td><td>一张RGB图: 3x224x224</td></tr>
<tr><td>4阶</td><td>4D张量</td><td>一批RGB图: 32x3x224x224</td></tr>
</table>

<p>在PyTorch中，所有数据都是张量：</p>
<pre><code>import torch

# 一批32张RGB图像 (batch, channel, height, width)
images = torch.randn(32, 3, 224, 224)
print(f"批次大小: {images.shape[0]}")
print(f"通道数: {images.shape[1]}")

# 典型的卷积层处理
conv = torch.nn.Conv2d(3, 64, kernel_size=3, padding=1)
features = conv(images)
print(f"卷积后形状: {features.shape}")  # (32, 64, 224, 224)
</code></pre>

<h4>4. 特征值与特征向量：理解数据的方向</h4>

<p>矩阵 <strong>A</strong> 的特征向量 <strong>v</strong> 满足 <strong>Av = lambda * v</strong>，即矩阵对这个向量的作用仅仅是拉伸（乘以特征值），不改变方向。这个概念在AI中极其重要：</p>
<ul>
<li><strong>PCA（主成分分析）</strong>：找协方差矩阵最大的几个特征值对应的特征向量，就是数据变化最大的方向，据此可以做降维</li>
<li><strong>谱聚类</strong>：利用图拉普拉斯矩阵的特征向量进行聚类</li>
<li><strong>网络分析</strong>：PageRank算法的核心就是求转移矩阵的主特征向量</li>
</ul>

<pre><code>import numpy as np

# 简单的PCA示例
X = np.random.randn(100, 5)  # 100个样本，5维
cov = np.cov(X.T)  # 协方差矩阵
eigenvalues, eigenvectors = np.linalg.eig(cov)

# 按特征值降序排列（找数据变化最大的方向）
idx = np.argsort(eigenvalues)[::-1]
top2 = eigenvectors[:, idx[:2]]  # 取前两个主成分

# 降维到2维
X_reduced = X @ top2
print(f"原始维度: {X.shape}, 降维后: {X_reduced.shape}")
</code></pre>

<h4>5. 线性代数在神经网络中的完整流程</h4>

<p>以一个简单的三层MLP为例，完整跟踪数据流动：</p>
<pre><code>
输入:  x (784维向量，一张拉直的MNIST图像)
        |  W1 @ x + b1  (W1: 256x784矩阵)
隐藏层1: h1 = ReLU(W1 @ x + b1)  (256维)
        |  W2 @ h1 + b2  (W2: 128x256矩阵)
隐藏层2: h2 = ReLU(W2 @ h1 + b2)  (128维)
        |  W3 @ h2 + b3  (W3: 10x128矩阵)
输出:   logits = W3 @ h2 + b3  (10维，对应10个类别)
        |  softmax
概率:   probs = softmax(logits)
</code></pre>
<p>每一步的核心操作都是 <strong>矩阵乘法 + 加法 + 激活函数</strong>。理解了线性代数，神经网络的"黑箱"就不复存在。</p>

<h4>小结</h4>
<ul>
<li>向量 = 数据点，矩阵 = 数据集合或变换</li>
<li>神经网络 = 矩阵乘法的堆叠</li>
<li>特征值分解是降维和数据分析的核心工具</li>
<li>张量就是高维矩阵，是深度学习的"一等公民"</li>
</ul>`
    },
    'ch2-2': {
        title: '概率论与统计',
        subtitle: '基础',
        difficulty: 'intro',
        readTime: '25分钟',
        tags: ['数学', '概率'],
        content: `<h3>概率论与统计</h3>

<p>如果说线性代数是AI的"骨骼"（数据结构），那么概率论和统计就是AI的"血液"（不确定性推理）。机器学习本质上是在不确定的世界中寻找确定的规律——我们永远无法收集到所有数据，永远存在噪声，永远需要量化"多大程度上可以信任模型的预测"。</p>

<h4>1. 概率的核心思想：量化不确定性</h4>

<p>在机器学习中，概率无处不在：</p>
<ul>
<li>分类器的输出："这张图有 87% 的概率是猫"</li>
<li>语言模型的生成：每个下一个词都有一个概率分布</li>
<li>强化学习的策略：在状态下选择每个动作的概率</li>
<li>贝叶斯推理：根据新证据更新信念</li>
</ul>

<pre><code>import numpy as np

# Softmax：将任意实数向量转换为概率分布
logits = np.array([2.0, 1.0, 0.1, 3.0])
exp_logits = np.exp(logits - np.max(logits))  # 减去最大值防止溢出
probs = exp_logits / exp_logits.sum()
print(f"Logits: {logits}")
print(f"概率分布: {probs}")
print(f"总和: {probs.sum():.4f}")  # 1.0
print(f"最可能类别: {np.argmax(probs)} (概率: {probs.max():.3f})")
</code></pre>

<h4>2. 核心概率分布</h4>

<p>理解几个关键分布是读懂机器学习论文的基础：</p>

<p><strong>正态分布（高斯分布）</strong> —— 机器学习中最常用的分布。中心极限定理告诉我们，大量独立随机变量的和趋近于正态分布。很多模型假设数据或噪声服从正态分布。</p>

<p><strong>伯努利分布</strong> —— 二元结果的概率建模（如点击/不点击，正/负样本）。</p>

<p><strong>多项分布</strong> —— 多分类任务的概率模型。语言模型预测下一个词就是多项分布。</p>

<p><strong>狄利克雷分布</strong> —— 多项分布的先验分布，在LDA主题模型等贝叶斯方法中广泛使用。</p>

<h4>3. 贝叶斯定理：机器学习的哲学基石</h4>

<p><strong>贝叶斯定理</strong> 是概率推理的核心公式。它提供了一个<strong>根据新证据更新信念</strong>的数学框架：</p>
<pre><code>
P(A|B) = P(B|A) * P(A) / P(B)

其中：
  P(A|B) = 后验概率（看到证据B后，对A的信度）
  P(A)   = 先验概率（看到证据前，对A的信度）
  P(B|A) = 似然（如果A为真，看到B的可能性）
  P(B)   = 证据（看到B的总概率）
</code></pre>

<p>一个经典直观例子——疾病检测悖论：</p>
<pre><code>
问题：某种疾病的发病率是 0.1%。检测准确率 99%
      （有病检出率99%，无病误报率1%）。
      如果你的检测结果是阳性，你真的有 99% 的概率得病吗？

P(有病|阳性) = P(阳性|有病) * P(有病) / P(阳性)
             = 0.99 * 0.001 / (0.99*0.001 + 0.01*0.999)
             = 0.00099 / 0.01098
             = 约 9%

结论：尽管检测准确率99%，但由于疾病本身极其罕见，
      阳性结果只意味着约9%的患病概率！
</code></pre>

<p>这个例子展示了先验概率如何影响后验概率。在机器学习中的对应概念：</p>
<ul>
<li><strong>先验（Prior）</strong> -> 正则化（L1/L2），模型参数的先验分布</li>
<li><strong>似然（Likelihood）</strong> -> 损失函数（最大化似然 = 最小化交叉熵）</li>
<li><strong>后验（Posterior）</strong> -> 训练后的模型参数分布</li>
</ul>

<h4>4. 最大似然估计（MLE）与损失函数</h4>

<p>机器学习训练的核心思想是<strong>最大似然估计</strong>：找到一组参数，使得"训练数据在这组参数下出现的概率"最大化。</p>

<p>取负对数后，最大化似然就等价于最小化负对数似然（NLL），这就直接导出了交叉熵损失函数：</p>
<pre><code>
CrossEntropy = -sum(y_true * log(y_pred))
</code></pre>

<p>这就是为什么分类任务用交叉熵作为损失函数——它本质上是在做最大似然估计。</p>

<h4>5. 统计推断：从数据中得出结论</h4>

<p>训练完模型后，我们需要回答：模型真的学到了东西吗？还是只是碰运气？</p>

<p><strong>假设检验</strong>：判断两组结果的差异是否统计显著。比如A/B测试中，新模型比旧模型高了0.5%的准确率，这是真实的改进还是随机波动？</p>

<p><strong>置信区间</strong>：给出参数估计的不确定性范围。"模型准确率 95% +/- 1.2% (95% CI)"比单纯的"95%"更有信息量。</p>

<pre><code>
from scipy import stats
import numpy as np

# 两个模型的10次交叉验证分数
model_a = np.array([0.92, 0.91, 0.93, 0.90, 0.92, 0.91, 0.93, 0.92, 0.91, 0.90])
model_b = np.array([0.93, 0.92, 0.94, 0.91, 0.93, 0.92, 0.94, 0.93, 0.92, 0.91])

# 配对t检验：B是否显著优于A？
t_stat, p_value = stats.ttest_rel(model_b, model_a)
print(f"t统计量: {t_stat:.3f}")
print(f"p值: {p_value:.4f}")
print(f"{'显著' if p_value < 0.05 else '不显著'} (alpha=0.05)")
</code></pre>

<h4>6. 信息论：熵与交叉熵</h4>

<p>信息论是连接概率和机器学习的重要桥梁：</p>
<ul>
<li><strong>熵（Entropy）</strong>：衡量随机变量的不确定性。分布越均匀，熵越大</li>
<li><strong>交叉熵（Cross Entropy）</strong>：衡量两个概率分布的差异 —— 这就是分类任务最常用的损失函数</li>
<li><strong>KL散度（KL Divergence）</strong>：衡量一个分布相对另一个分布的信息损失</li>
</ul>

<pre><code>
import numpy as np

def entropy(p):
    """计算分布的熵"""
    p = np.array(p)
    p = p[p > 0]  # 避免 log(0)
    return -np.sum(p * np.log2(p))

# 确定性分布 vs 均匀分布
certain = [0.99, 0.01]
uniform = [0.5, 0.5]
print(f"确定性分布的熵: {entropy(certain):.4f} bit")   # ~0.08
print(f"均匀分布的熵: {entropy(uniform):.4f} bit")     # 1.0
</code></pre>

<h4>小结</h4>
<ul>
<li>概率是量化不确定性的语言</li>
<li>贝叶斯定理是"从证据更新信念"的数学框架</li>
<li>最大似然估计直接导出交叉熵损失函数</li>
<li>信息论将"不确定性"量化为可优化的目标</li>
</ul>`
    },
    'ch2-3': {
        title: '微积分与优化',
        subtitle: '基础',
        difficulty: 'intermediate',
        readTime: '25分钟',
        tags: ['数学', '优化'],
        content: `<h3>微积分与优化</h3>

<p>微积分和优化是理解"模型如何学习"的关键。神经网络训练的本质就是一个优化问题：找到一组参数，使得损失函数的值最小。而梯度下降就是用微积分来指导这个搜索过程的算法。</p>

<h4>1. 导数：变化率的数学描述</h4>

<p><strong>导数（Derivative）</strong> 描述函数在某一点的变化率。如果导数 &gt; 0，函数在上升；导数 &lt; 0，函数在下降；导数 = 0，可能到达极值点。</p>

<p>在机器学习中的含义：损失函数对某个参数的偏导数告诉你——"如果我把这个参数增大一点点，损失会增大还是减小？"</p>

<pre><code>
import numpy as np

def f(x): return x**2  # 简单二次函数

def numerical_derivative(f, x, h=1e-5):
    """数值求导 - 有限差分法"""
    return (f(x + h) - f(x - h)) / (2 * h)

x = 3.0
print(f"f(x) = x^2 在 x=3 处的导数: {numerical_derivative(f, x):.1f}")
print(f"理论值: 2*x = {2*x:.1f}")  # 理论值: 6
</code></pre>

<h4>2. 梯度：多维空间中的方向导数</h4>

<p><strong>梯度（Gradient）</strong> 是导数的多维推广——一个向量，每个分量是函数对对应变量的偏导数。梯度指向函数增长最快的方向，<strong>负梯度指向下降最快的方向</strong>。</p>

<pre><code>
import numpy as np

# 二维函数的梯度
def f(x, y):
    return x**2 + 3*y**2  # 椭圆抛物面

def gradient(x, y):
    """f 的梯度: [df/dx, df/dy] = [2x, 6y]"""
    return np.array([2*x, 6*y])

point = np.array([2.0, 1.0])
grad = gradient(*point)
print(f"在点 {point} 处:")
print(f"  梯度: {grad}")
print(f"  梯度方向(上升最快): {grad / np.linalg.norm(grad)}")
print(f"  下降最快方向: {-grad / np.linalg.norm(grad)}")
</code></pre>

<h4>3. 链式法则与反向传播</h4>

<p><strong>链式法则（Chain Rule）</strong> 是反向传播（Backpropagation）的数学基础。对于复合函数 f(g(x))，其导数为 f'(g(x)) * g'(x)。</p>

<p>为什么深度学习需要链式法则？因为神经网络是函数的嵌套：</p>
<pre><code>
output = softmax(W3 @ ReLU(W2 @ ReLU(W1 @ x + b1) + b2) + b3)

这是一个复合函数！要计算损失对 W1 的梯度，需要：
dL/dW1 = dL/dout * dout/dh2 * dh2/dh1 * dh1/dW1

这就是链式法则，也是反向传播的全部秘密。
</code></pre>

<pre><code>
import torch

# PyTorch自动计算梯度（自动微分）
x = torch.tensor([2.0], requires_grad=True)
y = x**2 + 3*x + 1  # 复合函数: x^2 + 3x + 1

y.backward()  # 自动计算 dy/dx
print(f"x = {x.item()}")
print(f"y = {y.item()}")
print(f"dy/dx = {x.grad.item()}")  # 理论值: 2x + 3 = 7
print(f"理论值: 2*{x.item()} + 3 = {2*x.item() + 3}")
</code></pre>

<p>现代深度学习框架（PyTorch、TensorFlow、JAX）都内置了自动微分机制，你只需定义前向计算，框架会自动构建计算图并反向传播梯度。这就是为什么我们能用几十行代码训练一个复杂网络——梯度的计算完全自动化了。</p>

<h4>4. 梯度下降：学习的引擎</h4>

<p><strong>梯度下降（Gradient Descent）</strong> 是最基础的优化算法。参数更新公式：</p>
<pre><code>
theta_new = theta_old - learning_rate * gradient(L(theta_old))
</code></pre>

<pre><code>
import numpy as np

# 用梯度下降找 f(x) = x^2 的最小值
def gradient_descent(f_grad, start, lr=0.1, steps=20):
    x = start
    history = [x]
    for i in range(steps):
        grad = f_grad(x)
        x = x - lr * grad
        history.append(x)
    return x, history

f_grad = lambda x: 2*x  # f(x)=x^2 的导数
final, history = gradient_descent(f_grad, start=5.0, lr=0.1, steps=20)

print(f"起始点: {history[0]:.2f}")
print(f"最终点: {final:.6f}")
print(f"函数值: {final**2:.6f}")
</code></pre>

<h4>5. 学习率：最重要的超参数</h4>

<p>学习率是深度学习中最重要的超参数。它决定了每一步参数更新的幅度：</p>
<ul>
<li><strong>太大</strong>：震荡甚至发散，损失不降反升</li>
<li><strong>太小</strong>：收敛极慢，可能陷入局部最优</li>
<li><strong>刚好</strong>：平稳快速收敛</li>
</ul>

<p>常见的学习率调度策略：</p>
<ul>
<li><strong>阶梯衰减</strong>：每N个epoch将学习率乘以一个衰减因子（如0.1）</li>
<li><strong>余弦退火</strong>：学习率按余弦曲线从高到低</li>
<li><strong>Warmup</strong>：训练初期线性增加学习率到一个较大值，再逐步衰减——Transformer训练的标配</li>
</ul>

<h4>6. 主流优化器对比</h4>

<table>
<tr><th>优化器</th><th>核心思想</th><th>适用场景</th></tr>
<tr><td>SGD</td><td>最简单的梯度下降，每次用一个小批次计算梯度</td><td>需要精细调参的经典任务</td></tr>
<tr><td>SGD + Momentum</td><td>积累历史梯度作为"惯性"，加速收敛，减少震荡</td><td>训练CNN等</td></tr>
<tr><td>Adam</td><td>自适应学习率 + Momentum，对每个参数有不同的学习率</td><td>最通用，绝大多数任务的默认选择</td></tr>
<tr><td>AdamW</td><td>Adam + 解耦权重衰减（decoupled weight decay）</td><td>Transformer训练的标配（BERT、GPT都用它）</td></tr>
</table>

<pre><code>
import torch.optim as optim

model = torch.nn.Linear(10, 1)

# SGD with Momentum
optimizer_sgd = optim.SGD(model.parameters(), lr=0.01, momentum=0.9)

# Adam (最常用的默认优化器)
optimizer_adam = optim.Adam(model.parameters(), lr=0.001)

# AdamW (Transformer训练首选)
optimizer_adamw = optim.AdamW(model.parameters(), lr=0.001, weight_decay=0.01)

# 训练循环中:
# optimizer.zero_grad()    # 清零梯度
# loss.backward()           # 反向传播
# optimizer.step()           # 更新参数
</code></pre>

<h4>7. 损失函数全景</h4>

<p>损失函数是优化的目标——我们最小化它。不同任务用不同的损失函数：</p>

<table>
<tr><th>任务</th><th>常用损失函数</th><th>说明</th></tr>
<tr><td>二分类</td><td>Binary CrossEntropy</td><td>-y*log(y_hat) - (1-y)*log(1-y_hat)</td></tr>
<tr><td>多分类</td><td>CrossEntropy</td><td>结合了LogSoftmax和NLLLoss</td></tr>
<tr><td>回归</td><td>MSE</td><td>(y - y_hat)^2 / n，对异常值敏感</td></tr>
<tr><td>回归(抗异常值)</td><td>Huber Loss</td><td>MSE和MAE的平滑组合</td></tr>
<tr><td>对比学习</td><td>InfoNCE</td><td>拉近正样本对，推远负样本对</td></tr>
</table>

<pre><code>
import torch.nn.functional as F

# 分类
logits = torch.randn(3, 5)  # 3个样本，5类别
labels = torch.tensor([1, 0, 3])
loss = F.cross_entropy(logits, labels)

# 回归
pred = torch.randn(10)
target = torch.randn(10)
loss_mse = F.mse_loss(pred, target)

print(f"交叉熵损失: {loss:.4f}")
print(f"MSE损失: {loss_mse:.4f}")
</code></pre>

<h4>小结</h4>
<ul>
<li>梯度 = 损失函数增长最快的方向；负梯度 = 下降最快的方向</li>
<li>反向传播 = 链式法则的工程实现</li>
<li>学习率是最关键的超参数；Adam/AdamW是最常用的优化器</li>
<li>深度学习框架的自动微分让梯度计算完全自动化</li>
</ul>`
    }
};
