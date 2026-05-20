export const ch6Data = {
    ch6: {
        title: '大语言模型训练',
        subtitle: '训练',
        difficulty: 'advanced',
        readTime: '70分钟',
        tags: ['训练', '框架', '数据集'],
        content: `<h3>大语言模型训练</h3>
<p>了解了预训练和微调的理论后，这一章进入实战——大模型训练到底怎么做的？从数据准备到训练框架，从超参数配置到监控评估，我们将走完一个完整的训练流程。虽然大多数人不会亲自训练70B参数的大模型，但理解这个过程对于做微调、调试训练问题都有直接帮助。</p>

<h4>学习目标</h4>
<ul>
<li>掌握LLM训练数据的准备和处理方法</li>
<li>了解主流训练框架和关键配置参数</li>
<li>学会监控训练过程、评估模型效果</li>
</ul>`
    },
    'ch6-1': {
        title: '数据准备与清洗',
        subtitle: '基础',
        difficulty: 'intro',
        readTime: '25分钟',
        tags: ['数据', '清洗'],
        content: `<h3>数据准备与清洗</h3>

<p>在LLM领域有一句名言：<strong>"垃圾进，垃圾出"（Garbage In, Garbage Out）</strong>。数据质量直接决定了模型质量的上限。数据准备通常占整个训练项目50%以上的时间——这不是夸大，而是行业共识。</p>

<h4>1. 数据来源</h4>

<p>LLM训练数据通常来自多个渠道的混合：</p>
<ul>
<li><strong>Common Crawl</strong>：互联网快照，覆盖面广但质量参差不齐（占LLaMA数据的67%）</li>
<li><strong>书籍</strong>：文字质量高，深度好（古腾堡计划、Books3等）</li>
<li><strong>维基百科</strong>：结构化、多语言、质量高</li>
<li><strong>代码仓库</strong>：GitHub公开代码（训练代码能力的关键）</li>
<li><strong>学术论文</strong>：arXiv、PubMed等（增强学术推理能力）</li>
<li><strong>高质量论坛</strong>：Reddit（经过投票筛选）、StackExchange等</li>
</ul>

<p>LLaMA论文的经典数据配比：67.0% Common Crawl + 15.0% C4 + 4.5% GitHub + 4.5% Wikipedia + 4.5% Books + 2.5% ArXiv + 2.0% StackExchange。</p>

<h4>2. 数据清洗流程</h4>

<p>原始网页数据需要经过多层过滤才能用于训练：</p>

<pre><code>
清洗流程：
1. HTML解析：提取正文，去掉标签、广告、导航
2. 语言检测：只保留目标语言的内容
3. 质量过滤：
   - 去除过短文档（< 100字符）
   - 去除重复段落比例过高的文档
   - 去除包含大量脏话/仇恨言论的文档
   - 去除主要由特殊符号构成的文档
4. 去重：
   - 精确去重：SHA256哈希
   - 近似去重：MinHash LSH
   - 跨文档去重：去除几乎相同的段落
5. 隐私过滤：
   - 去除邮箱地址、电话号码
   - 去除IP地址、身份证号
6. 格式化：
   - 代码块标准化
   - Markdown化处理
</code></pre>

<h4>3. 数据混合策略</h4>

<p>不是所有数据都是等价的。LLaMA论文发现了一个重要的数据混合策略：</p>
<ul>
<li>在知识密集型任务上，增加Wikipedia和Books的比例效果最好</li>
<li>在代码任务上，GitHub数据是关键——但质量比数量更重要</li>
<li>过于多样化反而有害：需要对不同来源的采样比例做精细调优</li>
</ul>

<p><strong>数据退火（Data Annealing）</strong> 是最新的训练策略：在训练后期，用少量但质量极高的数据（如经过人工审核的精选文本）继续训练一小段时间，能显著提升模型质量。</p>

<h4>4. 微调数据格式</h4>

<p>SFT数据通常使用对话格式：</p>
<pre><code>// ShareGPT格式（最常用）
{
    "conversations": [
        {"from": "human", "value": "请用Python写一个快速排序"},
        {"from": "gpt", "value": "def quicksort(arr):\n    if len(arr) <= 1:\n        return arr..."},
        {"from": "human", "value": "能用更简洁的方式吗？"},
        {"from": "gpt", "value": "当然，这里是一个更简洁的版本..."}
    ]
}

// 训练时转换为:
// <|user|>请用Python写一个快速排序<|assistant|>def quicksort(arr):...
</code></pre>

<p>构建微调数据的关键原则：多样性、高质量、覆盖目标场景。最好的SFT数据往往不是最多的，而是最精心挑选的——几百条高质量示例往往优于上万条普通数据。</p>

<h4>小结</h4>
<ul>
<li>数据准备占训练时间50%以上，数据质量决定模型上限</li>
<li>LLM训练数据来自多种渠道，需精心配比</li>
<li>去重和质量过滤是数据清洗的核心</li>
<li>微调数据：少而精 > 多而杂</li>
</ul>`
    },
    'ch6-2': {
        title: '训练框架与配置',
        subtitle: '核心',
        difficulty: 'advanced',
        readTime: '25分钟',
        tags: ['训练框架', '配置'],
        content: `<h3>训练框架与配置</h3>

<p>当数据准备好后，就需要选择合适的训练框架和配置来启动训练。这涉及大量的工程决策——每个参数的选择都会影响训练效率、模型质量和成本。</p>

<h4>1. 主流训练框架</h4>

<table>
<tr><th>框架</th><th>开发者</th><th>特点</th></tr>
<tr><td><strong>Megatron-LM</strong></td><td>NVIDIA</td><td>最成熟的大模型训练框架，GPT-3/LLaMA都用它</td></tr>
<tr><td><strong>DeepSpeed</strong></td><td>Microsoft</td><td>ZeRO优化，显存效率极高，易用性好</td></tr>
<tr><td><strong>FSDP</strong></td><td>Meta/PyTorch</td><td>PyTorch原生分布式方案</td></tr>
<tr><td><strong>ColossalAI</strong></td><td>HPC-AI Tech</td><td>开源社区方案，支持多种并行策略</td></tr>
</table>

<p>大多数开源项目实际使用 Megatron-LM + DeepSpeed 的组合：Megatron处理模型并行，DeepSpeed处理ZeRO优化。</p>

<h4>2. 关键超参数</h4>

<pre><code>
训练超参数配置示例（LLaMA-7B）:
{
    "model_dim": 4096,          # 隐藏层维度
    "num_layers": 32,            # Transformer层数
    "num_heads": 32,             # 注意力头数
    "max_seq_len": 2048,         # 最大序列长度
    "vocab_size": 32000,         # 词汇表大小
    "batch_size": 4M tokens,     # 全局批次大小（以token计）
    "learning_rate": 3e-4,       # 初始学习率
    "lr_schedule": "cosine",     # 学习率调度策略
    "warmup_steps": 2000,        # 预热步数
    "weight_decay": 0.1,         # 权重衰减
    "grad_clip": 1.0,            # 梯度裁剪
    "optimizer": "AdamW",        # 优化器
    "mixed_precision": "bf16",   # 混合精度训练
}
</code></pre>

<p><strong>学习率</strong> 是最重要的超参数。LLM训练通常使用：</p>
<ul>
<li><strong>Cosine调度</strong>：学习率按余弦曲线从初始值衰减到接近0</li>
<li><strong>Warmup</strong>：前N步线性增加学习率，防止训练初期不稳定</li>
<li>LLaMA-7B典型学习率：3e-4，批次越大，学习率可以越高</li>
</ul>

<h4>3. 混合精度训练</h4>

<p>现代大模型训练几乎全部使用<strong>混合精度</strong>：</p>
<ul>
<li><strong>FP32</strong>：存储优化器状态和权重主副本（保持精度）</li>
<li><strong>BF16/FP16</strong>：前向和反向传播（2x速度，一半显存）</li>
<li><strong>BF16优于FP16</strong>：动态范围更大（与FP32相同），不需要loss scaling，是LLM训练的首选</li>
</ul>

<pre><code>
混合精度训练流程：
1. 权重以FP32存储（主副本）
2. 前向/反向传播：转换为BF16计算（快）
3. 梯度累加到FP32主副本（保持精度）
4. 优化器更新FP32权重
5. 重复

效果：训练速度2x，显存减半，精度几乎无损
</code></pre>

<h4>4. 显存优化技巧</h4>

<p>训练大模型显存不够？这些技术可以帮你：</p>
<ul>
<li><strong>梯度检查点（Gradient Checkpointing）</strong>：不存储所有中间激活，反向传播时重新计算 → 3x显存节省，30%速度损失</li>
<li><strong>ZeRO优化</strong>：分片存储优化器状态、梯度、参数 → N倍显存节省</li>
<li><strong>CPU Offload</strong>：将优化器状态放到CPU内存 → 打破GPU显存限制</li>
<li><strong>Flash Attention</strong>：不存储完整注意力矩阵 → 减少注意力层显存</li>
</ul>

<h4>小结</h4>
<ul>
<li>Megatron-LM + DeepSpeed是训练大模型的标准组合</li>
<li>学习率是最重要的超参数，使用Cosine + Warmup调度</li>
<li>BF16混合精度训练是标配，速度2x显存减半</li>
<li>梯度检查点 + ZeRO是节省显存的核心技术组合</li>
</ul>`
    },
    'ch6-3': {
        title: '训练监控与评估',
        subtitle: '进阶',
        difficulty: 'advanced',
        readTime: '25分钟',
        tags: ['监控', '评估'],
        content: `<h3>训练监控与评估</h3>

<p>训练大模型就像发射火箭——你不可能等它到了目的地才知道路线是否正确。持续监控训练过程，及时发现并处理问题，是保证训练成功的关键。</p>

<h4>1. 训练监控指标</h4>

<table>
<tr><th>指标</th><th>含义</th><th>关注点</th></tr>
<tr><td>Loss</td><td>训练损失</td><td>平稳下降 = 正常；震荡 = 学习率太大；不降 = 模型或数据问题</td></tr>
<tr><td>Perplexity</td><td>困惑度 = exp(loss)</td><td>数值越小越好，评估生成质量</td></tr>
<tr><td>Gradient Norm</td><td>梯度的L2范数</td><td>突然飙升 = 训练不稳定；持续为0 = 梯度消失</td></tr>
<tr><td>Learning Rate</td><td>当前学习率</td><td>确认调度器按预期工作</td></tr>
<tr><td>GPU利用率</td><td>GPU计算利用率</td><td>应>80%；低于50%说明有瓶颈</td></tr>
<tr><td>显存使用</td><td>已用/总显存</td><td>接近100%可能导致OOM</td></tr>
<tr><td>吞吐量</td><td>tokens/second</td><td>衡量训练速度，下降说明有性能问题</td></tr>
</table>

<h4>2. 训练损失曲线诊断</h4>

<pre><code>
训练Loss的几种典型模式：

正常:  ╲___ (快速下降后平缓收敛)
欠拟合: ___ (损失居高不下)
过拟合: ╲_╱ (训练loss降，验证loss升)
震荡:   ╲╱╲╱ (非常不稳定)
Loss Spike: ╲__/‾╲ (突然飙升后恢复，常见于大规模训练)

对策：
- 欠拟合: 增大模型、降低正则化
- 过拟合: 增加数据、增加Dropout
- Loss Spike: 跳过该步，回滚到之前的检查点继续
</code></pre>

<h4>3. 模型评估方法</h4>

<p>训练过程中的评估分为两类：</p>

<p><strong>自动化基准测试（Benchmark）</strong>：</p>
<ul>
<li><strong>MMLU</strong>：多学科知识问答（57个学科），衡量知识广度</li>
<li><strong>HellaSwag</strong>：常识推理，衡量对日常场景的理解</li>
<li><strong>HumanEval</strong>：代码生成正确率，衡量编程能力</li>
<li><strong>GSM8K</strong>：小学数学题，衡量数学推理能力</li>
<li><strong>MT-Bench</strong>：多轮对话质量，衡量聊天能力</li>
</ul>

<p><strong>人工评估</strong>：自动化指标无法完全衡量对话质量。通常会让标注者对模型的回复进行打分（帮助性、安全性、准确性）。这也是RLHF中奖励模型训练的数据来源。</p>

<pre><code># 使用lm-evaluation-harness评估
!lm_eval --model hf \
    --model_args pretrained=meta-llama/Llama-2-7b-hf \
    --tasks mmlu,hellaswag,gsm8k \
    --device cuda:0 \
    --batch_size 8
</code></pre>

<h4>4. 常见训练故障与对策</h4>

<table>
<tr><th>故障</th><th>症状</th><th>对策</th></tr>
<tr><td>OOM</td><td>CUDA Out of Memory</td><td>减小batch size / 启用GC / ZeRO-3</td></tr>
<tr><td>Loss NaN</td><td>损失突然变成NaN</td><td>降低学习率 / 梯度裁剪 / 跳过该步</td></tr>
<tr><td>训练不稳定</td><td>Loss剧烈震荡</td><td>降低学习率 / 增加warmup步数 / 换BF16</td></tr>
<tr><td>GPU故障</td><td>NCCL timeout</td><td>检查GPU硬件 / 降低通信频率</td></tr>
<tr><td>数据损坏</td><td>loss突然异常</td><td>检查最近的训练数据批次</td></tr>
</table>

<h4>5. 检查点（Checkpoint）策略</h4>

<p>大规模训练必须定期保存检查点：</p>
<ul>
<li><strong>频率</strong>：每N步（通常1000-5000步）保存一次</li>
<li><strong>保留策略</strong>：保留最近的K个检查点 + 最佳验证loss的检查点</li>
<li><strong>恢复训练</strong>：加载检查点后，从对应步数继续（需要保存优化器状态）</li>
</ul>

<pre><code>
# HuggingFace Trainer中的检查点保存
training_args = TrainingArguments(
    output_dir="./checkpoints",
    save_steps=1000,           # 每1000步保存
    save_total_limit=3,        # 最多保留3个最近的
    load_best_model_at_end=True,
    metric_for_best_model="eval_loss",
)
</code></pre>

<h4>小结</h4>
<ul>
<li>持续监控loss、梯度、GPU利用率是训练的必修课</li>
<li>自动化基准 + 人工评估 = 完整的模型评价体系</li>
<li>Loss Spike是大规模训练中常见的"幽灵"，通常会自动恢复</li>
<li>检查点是训练安全网——大模型训练不能没有它</li>
</ul>`
    }
};
