export const ch11Data = {
    ch11: {
        title: '会模型微调',
        subtitle: '微调',
        difficulty: 'advanced',
        readTime: '70分钟',
        tags: ['微调', 'LoRA', 'PEFT'],
        content: `<h3>会模型微调</h3>
<p>通用大模型很强，但要在特定领域（医疗、法律、金融）或特定风格（客服语气、品牌调性）上达到生产级效果，微调是必经之路。本章从微调原理讲到LoRA实战，帮助你掌握这一核心技能。</p>

<h4>学习目标</h4>
<ul>
<li>理解微调的原理和与预训练的区别</li>
<li>掌握LoRA和PEFT等参数高效微调方法</li>
<li>能够独立完成一个完整的微调流程</li>
</ul>`
    },
    'ch11-1': {
        title: '微调原理与方法',
        subtitle: '原理',
        difficulty: 'advanced',
        readTime: '25分钟',
        tags: ['微调', 'Fine-tuning'],
        content: `<h3>微调原理与方法</h3>

<p><strong>微调（Fine-tuning）</strong> 是在预训练模型的基础上，用特定领域的数据继续训练，使模型适应特定任务。与从头训练相比，微调只需要极少的数据和计算资源。</p>

<h4>1. 为什么要微调？</h4>

<p>通用模型的问题：</p>
<ul>
<li>不了解你的特定领域知识（如公司内部产品文档）</li>
<li>输出风格不符合你的需求（如需要更正式的客服语气）</li>
<li>在某些任务上表现不够好（如法律文书分析）</li>
</ul>

<p>微调可以解决这些问题。比如，用几百条高质量的客服对话数据微调后，模型就能学会你的品牌语气和产品知识。</p>

<h4>2. 微调 vs 提示工程 vs RAG</h4>

<table>
<tr><th>方法</th><th>原理</th><th>适合场景</th></tr>
<tr><td>提示工程</td><td>优化输入文本</td><td>快速尝试，简单任务</td></tr>
<tr><td>RAG</td><td>检索外部知识</td><td>需要实时/海量知识，频繁更新</td></tr>
<tr><td>微调</td><td>修改模型参数</td><td>需要改变模型行为/风格，固定领域知识</td></tr>
<tr><td>全量预训练</td><td>从头训练</td><td>需要全新的基础能力（极少使用）</td></tr>
</table>

<p><strong>选择建议</strong>：先尝试提示工程 -> 不够用就加RAG -> 还需要改变模型行为就微调。</p>

<h4>3. 全参数微调的代价</h4>
<pre><code>
微调LLaMA-7B（全参数，FP16）:
模型参数: 14GB
优化器状态(Adam): 56GB
梯度: 14GB
激活值: ~20GB
总计: ~104GB -> 至少2张A100 80GB
</code></pre>
<p>这就是为什么参数高效微调方法（如LoRA）如此重要——它让普通开发者也能微调大模型。</p>

<h4>小结</h4>
<ul>
<li>微调 = 在预训练模型上继续训练以适应特定任务</li>
<li>提示工程 -> RAG -> 微调 -> 预训练，难度递增</li>
<li>全参数微调极其昂贵，参数高效方法是主流</li>
</ul>`
    },
    'ch11-2': {
        title: 'LoRA与PEFT技术',
        subtitle: '核心',
        difficulty: 'advanced',
        readTime: '25分钟',
        tags: ['LoRA', 'PEFT', '参数高效'],
        content: `<h3>LoRA与PEFT技术</h3>

<p><strong>PEFT（Parameter-Efficient Fine-Tuning）</strong> 是参数高效微调的统称。其核心思想是：不修改原始模型的所有参数，而是添加少量可训练参数，冻结原模型权重。这样只需训练1%甚至更少的参数就能达到接近全参数微调的效果。</p>

<h4>1. LoRA的核心原理</h4>

<p>LoRA（Low-Rank Adaptation）在原始权重矩阵旁边添加一个<strong>低秩分解矩阵</strong>：</p>
<pre><code>
原始: h = W * x  (W是预训练权重，冻结)
LoRA: h = W * x + B * A * x  (B*A是低秩矩阵，可训练)

其中:
W: d x d  (原始权重，4096x4096 = 16M参数)
A: d x r  (降维矩阵)
B: r x d  (升维矩阵)
r: rank，通常为8-64

可训练参数: A + B = 2*d*r
当 r=16, d=4096: 2*4096*16 = 131K参数（仅为原始的 0.8%！）
</code></pre>

<h4>2. LoRA的优势</h4>
<ul>
<li><strong>极低的显存需求</strong>：只需存储LoRA权重（几MB），不需要完整优化器状态</li>
<li><strong>训练速度快</strong>：只更新少量参数</li>
<li><strong>可插拔</strong>：一个基座模型可以插上多个LoRA适配器，切换任务只需换适配器</li>
<li><strong>无推理延迟</strong>：可以将LoRA权重合并到原模型中，推理时不增加计算量</li>
</ul>

<pre><code>from peft import LoraConfig, get_peft_model
from transformers import AutoModelForCausalLM

# 加载基座模型
model = AutoModelForCausalLM.from_pretrained(
    "meta-llama/Llama-2-7b-hf",
    torch_dtype=torch.float16,
    device_map="auto"
)

# 配置LoRA
lora_config = LoraConfig(
    r=16,               # rank
    lora_alpha=32,      # 缩放因子
    target_modules=["q_proj", "v_proj"],  # 对哪些层应用LoRA
    lora_dropout=0.1,
    bias="none",
    task_type="CAUSAL_LM"
)

# 包装模型
model = get_peft_model(model, lora_config)
model.print_trainable_parameters()
# 输出: trainable params: 8.4M || all params: 6.7B || trainable%: 0.125%
</code></pre>

<h4>3. 其他PEFT方法</h4>
<ul>
<li><strong>QLoRA</strong>：LoRA + 4bit量化基座模型，可以在单张RTX 4090上微调70B模型</li>
<li><strong>Prefix Tuning</strong>：在输入前添加可训练的"前缀"向量</li>
<li><strong>Adapter</strong>：在Transformer层之间插入小型可训练网络</li>
</ul>

<h4>小结</h4>
<ul>
<li>LoRA通过低秩矩阵在冻结原模型基础上学习新知识</li>
<li>训练参数量仅为原始的0.1%-1%，显存需求降低10x+</li>
<li>QLoRA让消费级GPU也能微调70B级模型</li>
<li>PEFT是让微调普及化的关键技术</li>
</ul>`
    },
    'ch11-3': {
        title: '微调实践流程',
        subtitle: '实战',
        difficulty: 'advanced',
        readTime: '25分钟',
        tags: ['微调实战', '数据集'],
        content: `<h3>微调实践流程</h3>

<p>从零开始完成一次完整的微调，包括数据准备、训练、评估和部署。</p>

<h4>1. 数据准备</h4>
<pre><code>
微调数据格式（对话型）:
[
  {
    "messages": [
      {"role": "system", "content": "你是一个专业的客服助手"},
      {"role": "user", "content": "如何退货？"},
      {"role": "assistant", "content": "您可以在订单页面点击..."}
    ]
  },
  ...
]

数据质量检查清单:
[] 对话格式正确，无格式错误
[] 角色标签一致（system/user/assistant）
[] 回复内容准确、有帮助
[] 覆盖了核心使用场景
[] 数据量足够（SFT建议500-5000条高质量对话）
</code></pre>

<h4>2. 训练配置</h4>
<pre><code>from transformers import TrainingArguments

training_args = TrainingArguments(
    output_dir="./lora-finetuned",
    per_device_train_batch_size=4,
    gradient_accumulation_steps=4,  # 等效batch_size = 4*4 = 16
    num_train_epochs=3,
    learning_rate=2e-4,              # LoRA学习率通常比全参数微调高
    warmup_ratio=0.03,
    logging_steps=10,
    save_strategy="epoch",
    bf16=True,                       # 使用BF16混合精度
    report_to="wandb",               # 可选：记录到Weights & Biases
)
</code></pre>

<h4>3. 评估与迭代</h4>
<p>微调后需要评估：</p>
<ul>
<li><strong>自动评估</strong>：在预留的测试集上计算loss/perplexity</li>
<li><strong>人工评估</strong>：让标注者对微调前后的模型输出打分</li>
<li><strong>A/B测试</strong>：在生产环境中对比新旧模型的关键指标</li>
</ul>

<p>微调是迭代过程——很少一次就完美。根据评估结果调整数据、超参数，再次训练。</p>

<h4>4. 常见问题</h4>
<ul>
<li><strong>过拟合</strong>：训练loss降但测试loss升 -> 减少epoch、增加数据、加大dropout</li>
<li><strong>灾难性遗忘</strong>：学会了新任务但忘了原有能力 -> 混合一部分通用数据</li>
<li><strong>训练不稳定</strong>：loss震荡 -> 降低学习率、增加warmup</li>
</ul>

<h4>小结</h4>
<ul>
<li>数据质量是微调成功的第一要素</li>
<li>LoRA学习率通常设为2e-4，比全参数微调高</li>
<li>微调是迭代过程：训练 -> 评估 -> 调整 -> 再训练</li>
<li>防止灾难性遗忘：混合通用数据</li>
</ul>`
    }
};
