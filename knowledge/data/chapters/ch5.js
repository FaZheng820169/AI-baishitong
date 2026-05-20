export const ch5Data = {
    ch5: {
        title: '大语言模型算法基础',
        subtitle: '算法',
        difficulty: 'intermediate',
        readTime: '70分钟',
        tags: ['NLP', 'LLM', '算法'],
        content: `<h3>大语言模型算法基础</h3>
<p>这一章是理解"大模型为什么能听懂人话"的关键。我们将从NLP最基础的概念——词嵌入——开始，逐步深入到预训练和微调这两个塑造大模型能力的核心阶段。这些知识是你从"会用大模型"进阶到"理解大模型"的分水岭。</p>

<h4>为什么这些算法知识重要？</h4>
<p>当你调用ChatGPT API时，背后经历了Tokenizer分词 -> Embedding向量化 -> Transformer推理 -> 采样生成。理解这些步骤不仅能帮你更好地使用模型，还能让你在模型表现不佳时知道从哪里入手优化——是数据问题？是微调策略问题？还是推理参数问题？</p>

<h4>学习目标</h4>
<ul>
<li>理解文本如何从"字符串"变成模型能理解的"数字"（词嵌入、分词器）</li>
<li>掌握预训练的核心原理：语言模型如何"自学"世界知识</li>
<li>理解监督微调（SFT）和人类反馈强化学习（RLHF）的区别和作用</li>
</ul>`
    },
    'ch5-1': {
        title: 'NLP基础与词嵌入',
        subtitle: '基础',
        difficulty: 'intro',
        readTime: '25分钟',
        tags: ['NLP', '词嵌入'],
        content: `<h3>NLP基础与词嵌入</h3>

<p>计算机不认识"苹果"这个汉字，它只认识0和1。要让神经网络处理文本，第一步就是将文字转化为数字。这个过程就是<strong>文本向量化</strong>，是整个NLP大厦的地基。</p>

<h4>1. 分词（Tokenization）：将文本切成小块</h4>

<p>在大模型眼中，文本不是以"词"为单位，而是以<strong>Token</strong>为单位。Token可能是完整的词，也可能是词的片段（子词）。</p>

<pre><code>
文本: "我喜欢人工智能"
GPT-4 tokenizer: ["我", "喜欢", "人工智能"]  -> 3 tokens
文本: "I love artificial intelligence"
GPT-4 tokenizer: ["I", " love", " artificial", " intelligence"] -> 4 tokens
</code></pre>

<p><strong>BPE（Byte Pair Encoding）</strong> 是最主流的分词算法，GPT系列、LLaMA都在使用。它的核心思想是：从字符开始，反复合并出现频率最高的相邻符号对，直到达到预设的词汇表大小。</p>

<p>为什么子词分词更好？因为可以处理任何新词——即使训练时没见过"ChatGPT"，它也能被拆成"Chat" + "G" + "PT"这三个已知的子词。</p>

<pre><code>from transformers import AutoTokenizer

# 加载GPT-2的分词器
tokenizer = AutoTokenizer.from_pretrained("gpt2")
text = "Hello, how are you today?"
tokens = tokenizer.encode(text)
print(f"原文: {text}")
print(f"Token IDs: {tokens}")
print(f"解码: {tokenizer.decode(tokens)}")
print(f"词汇表大小: {tokenizer.vocab_size}")  # 50257
</code></pre>

<h4>2. 词嵌入（Word Embedding）：给每个Token一个"意义向量"</h4>

<p>Token ID只是一个整数，不包含任何语义信息。词嵌入将每个Token映射到一个高维稠密向量，使得语义相似的词向量距离近。</p>

<p>经典案例：<strong>king - man + woman ≈ queen</strong> ——词向量之间的线性运算能够捕捉语义关系。</p>

<pre><code>
词嵌入矩阵：vocab_size x embedding_dim
GPT-3: 50257 x 12288 的矩阵

每个Token被映射为一个12288维的向量
这个向量就是模型"理解"这个词的方式

例如:
"国王" -> [0.23, -0.54, 0.87, ..., 0.12]
"王后" -> [0.25, -0.51, 0.88, ..., 0.10]
这两个向量非常接近，因为它们在语义上相关
</code></pre>

<p>最初的词嵌入是静态的（Word2Vec、GloVe），每个词有一个固定的向量。现在的大模型使用<strong>上下文相关的词嵌入</strong>——同一个词在不同句子中会有不同的向量表示。</p>

<pre><code>
"苹果很好吃" vs "苹果发布了新手机"
"苹果"的上下文嵌入在这两个句子中完全不同！
第一个接近"水果"，第二个接近"公司"
这就是Transformer的注意力机制在起作用
</code></pre>

<h4>3. 文本预处理完整流程</h4>

<pre><code>
原始文本
    | 清洗（去HTML、特殊字符、统一编码）
正常化文本
    | 分词（BPE/WordPiece/SentencePiece）
Token ID 序列
    | 词嵌入查询（查表）
向量序列 (n_tokens x embedding_dim)
    | + 位置编码
     | 送入Transformer
</code></pre>

<h4>小结</h4>
<ul>
<li>分词器（Tokenizer）决定文本如何被切割成Token</li>
<li>BPE是最主流的分词算法，能处理任意新词</li>
<li>词嵌入将离散的Token ID变成连续的语义向量</li>
<li>现代LLM使用上下文相关的嵌入，同一个词在不同上下文中表示不同</li>
</ul>`
    },
    'ch5-2': {
        title: '预训练与自监督学习',
        subtitle: '核心',
        difficulty: 'advanced',
        readTime: '25分钟',
        tags: ['预训练', '自监督'],
        content: `<h3>预训练与自监督学习</h3>

<p>预训练（Pre-training）是大语言模型能力的来源。在这个阶段，模型在海量无标注文本上进行自监督学习，不断预测下一个词。经过数千亿Token的训练，模型逐渐学会了语法、推理、世界知识——这些都不是人类标注的，而是模型从文本中自己"悟"出来的。</p>

<h4>1. 语言模型的目标：预测下一个词</h4>

<p>GPT类模型的核心训练目标非常简单：<strong>给定前面的词，预测下一个词</strong>。</p>

<pre><code>
输入:  "中国的首都是"
目标:  预测 "北京"

P("北京" | "中国的首都是") = ?
模型计算词汇表中每个词的概率，最大化正确词的概率

Loss = -log(P("北京" | "中国的首都是"))
对所有训练数据求和 -> 最小化这个损失
</code></pre>

<p>这个看似简单的任务有一个强大的特性：<strong>不需要人工标注</strong>。任何文本都可以作为训练数据——只需要把第N+1个词作为第1到N个词的标签。这就是"自监督学习"——标签来自数据本身。</p>

<h4>2. 预训练数据：规模决定一切</h4>

<p>训练数据的质量和规模直接影响模型能力：</p>

<table>
<tr><th>模型</th><th>训练Token数</th><th>数据来源</th></tr>
<tr><td>GPT-3</td><td>300B</td><td>Common Crawl, Books, Wikipedia</td></tr>
<tr><td>LLaMA 2</td><td>2T</td><td>经过精心过滤的公开数据</td></tr>
<tr><td>GPT-4</td><td>推测 13T+</td><td>未公开</td></tr>
</table>

<p>数据处理流程是预训练中最耗时但最关键的环节：</p>
<pre><code>
原始网页（Common Crawl）
  | 语言检测（去除非目标语言）
  | 质量过滤（去垃圾、去重复、去短文本）
  | 去重（MinHash LSH，精确去重和近似去重）
  | 隐私过滤（去除个人信息、PII）
  | 毒性过滤（去除有害内容）
  | 格式化（Markdown化、代码块标注）
高质量训练语料
</code></pre>

<p>LLaMA论文透露了一个重要发现：<strong>用小而精的数据训练比用大而杂的数据更有效</strong>。2T Token的高质量数据优于10T Token的未过滤数据。</p>

<h4>3. 涌现能力：规模带来的质变</h4>

<p>预训练最神奇的现象是<strong>涌现能力（Emergent Abilities）</strong>——某些能力在模型参数达到一定规模后突然出现，小模型完全没有。</p>

<pre><code>
涌现能力示例：
- 思维链推理（Chain-of-Thought）: 模型能一步步推理
- 指令遵循: 理解并执行复杂指令
- 上下文学习（In-Context Learning）: 从几个示例中学会新任务
- 代码生成和调试: 写代码、修bug

这些能力都不是显式训练的！
它们随着模型规模和训练数据量的增加自发涌现。
</code></pre>

<p>这就是为什么大家都在追求更大的模型和更多的数据——因为Scaling Law（规模定律）表明，在可预见的范围内，投入更多算力就能获得更好的性能。</p>

<h4>4. 预训练的成本</h4>

<p>预训练也是AI领域最昂贵的环节：</p>
<ul>
<li>LLaMA 2 70B：约 1,720,000 GPU小时（A100），成本约 $200-400万</li>
<li>GPT-4级别：估计需要 50,000-100,000 张H100训练数月，成本上亿美元</li>
</ul>

<h4>小结</h4>
<ul>
<li>预训练 = 海量无标注文本上做"下一个词预测"</li>
<li>自监督学习的标签来自数据本身，无需人工标注</li>
<li>数据质量比数据量更重要</li>
<li>涌现能力是规模带来的质变</li>
<li>预训练极其昂贵，是大模型"烧钱"的主要环节</li>
</ul>`
    },
    'ch5-3': {
        title: '监督微调与RLHF',
        subtitle: '进阶',
        difficulty: 'advanced',
        readTime: '25分钟',
        tags: ['微调', 'RLHF', '对齐'],
        content: `<h3>监督微调与RLHF</h3>

<p>预训练完成后的模型只是一个"什么都懂但不知道怎么对话"的原始模型。它会续写文本，但不会遵循指令，经常输出不相关甚至有害的内容。让模型变得"有用且安全"，需要两个关键步骤：<strong>监督微调（SFT）</strong>和<strong>人类反馈强化学习（RLHF）</strong>。</p>

<h4>1. 预训练模型的局限性</h4>

<p>原始预训练模型的问题：</p>
<pre><code>
用户: "请帮我写一首关于春天的诗"
预训练模型输出: "，并发送给朋友。春天是万物复苏的季节..."
                  ^ 它把用户输入当成了文章开头来续写，而不是回答
</code></pre>

<p>预训练模型只会"续写"，不会"回答"。需要教会它<strong>指令遵循</strong>。</p>

<h4>2. 监督微调（SFT）</h4>

<p>SFT用高质量的人工标注的"指令-回答"对来微调模型。数据格式：</p>
<pre><code>
{
    "instruction": "请解释什么是机器学习",
    "input": "",
    "output": "机器学习是人工智能的一个分支..."
}
</code></pre>

<p>通过在这些格式化的对话数据上训练，模型学会：</p>
<ul>
<li>识别指令格式并给出恰当回应</li>
<li>区分"用户输入"和"自己应生成的内容"</li>
<li>遵循多轮对话的上下文</li>
</ul>

<p>SFT数据通常由人类标注者编写，数量在几万到几十万条。相比预训练的万亿级Token，SFT数据量很小，但对模型行为的影响极大。</p>

<h4>3. RLHF：人类反馈强化学习</h4>

<p>SFT后的模型已经能遵循指令，但输出质量还不够好。RLHF通过人类的偏好反馈进一步优化模型：</p>

<pre><code>
RLHF三步流程：

Step 1: 收集人类偏好数据
  给标注者看同一个prompt的两个不同回复，
  标注哪个更好。

Step 2: 训练奖励模型（Reward Model）
  用偏好数据训练一个模型，
  输入=(prompt, response)，输出=人类觉得多好

Step 3: PPO强化学习
  用奖励模型作为"打分器"，
  通过强化学习优化LLM，
  目标是生成奖励模型给高分的回复
</code></pre>

<p>RLHF是ChatGPT成功的关键。它让模型学会了：</p>
<ul>
<li>给出更详细、更有帮助的回答</li>
<li>承认不确定性（"我不确定..."/"根据目前的了解..."）</li>
<li>拒绝不当请求</li>
<li>保持礼貌和专业的语气</li>
</ul>

<p><strong>DPO（Direct Preference Optimization）</strong> 是RLHF的简化替代方案。它直接从偏好数据中优化模型，不需要显式训练奖励模型和做PPO，训练更稳定，效果相当。很多开源模型（如Zephyr）使用DPO进行对齐。</p>

<h4>4. 训练流程全景</h4>

<pre><code>
预训练 (Pre-training)
  | 数万亿Token，自监督学习，成本最高
  | -> "什么都懂的原始模型"
监督微调 (SFT)  
  | 数万条指令数据，教会对话和指令遵循
  | -> "会对话的模型"
RLHF / DPO
  | 人类偏好数据，优化输出质量和对齐
  | -> "有用且安全的Chat模型"
</code></pre>

<h4>小结</h4>
<ul>
<li>预训练 = 知识获取，SFT = 指令遵循，RLHF = 对齐优化</li>
<li>SFT教会模型"怎么回答问题"，只需几万条高质量数据</li>
<li>RLHF用人类偏好训练奖励模型，再通过PPO优化LLM</li>
<li>DPO是RLHF的简化方案，训练更稳定</li>
</ul>`
    }
};
