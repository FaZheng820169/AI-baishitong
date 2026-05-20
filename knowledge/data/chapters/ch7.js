export const ch7Data = {
    ch7: {
        title: '大语言模型推理',
        subtitle: '推理',
        difficulty: 'intermediate',
        readTime: '55分钟',
        tags: ['推理', '解码', '部署'],
        content: `<h3>大语言模型推理</h3>
<p>训练模型是为了使用模型。推理（Inference）阶段决定了用户实际感受到的模型质量——回复是否连贯？是否多样？生成速度如何？本章深入解码策略、推理优化和服务部署，这是决定AI产品用户体验的关键环节。</p>

<h4>学习目标</h4>
<ul>
<li>掌握temperature、top-k、top-p等解码参数的含义和调优方法</li>
<li>理解KV Cache、Flash Attention等推理加速技术</li>
<li>了解生产环境部署LLM的最佳实践</li>
</ul>`
    },
    'ch7-1': {
        title: '解码策略',
        subtitle: '基础',
        difficulty: 'intro',
        readTime: '25分钟',
        tags: ['解码', '生成策略'],
        content: `<h3>解码策略</h3>

<p>大模型生成文本时，不是"想"出一个词就直接输出。它在每一步计算整个词汇表的概率分布，然后根据<strong>解码策略</strong>选择一个词。不同的解码策略会产生截然不同的生成效果——同样的模型，参数设置不同，输出质量可能天差地别。</p>

<h4>1. 贪婪解码（Greedy Decoding）</h4>

<p>每步选择概率最高的词。简单直接，但容易陷入重复循环。</p>
<pre><code>
问题: "写一首诗"
贪婪: "春天来了春天来了春天来了春天来了春天来了..."
       ^ 陷入重复！因为一旦选择了"春天来了"，模型发现接"春天来了"的概率最高
</code></pre>

<h4>2. Temperature：控制"创造力"</h4>

<p>Temperature将logits除以一个温度值后再做softmax。核心公式：<code>p_i = exp(z_i/T) / sum(exp(z_j/T))</code></p>

<ul>
<li><strong>T = 0</strong>：等价于贪婪解码，每次选概率最高的</li>
<li><strong>T = 0.2-0.5</strong>：确定性较强，适合代码生成、翻译、事实问答</li>
<li><strong>T = 0.7-1.0</strong>：平衡创造性和连贯性，适合日常对话</li>
<li><strong>T = 1.2-2.0</strong>：高度随机，适合创意写作、头脑风暴</li>
</ul>

<p>直观理解：T>1时，概率分布变得更"平坦"——原本不太可能的词获得了更大的被选中的机会。</p>

<h4>3. Top-K采样</h4>

<p>每步只从概率最高的K个词中采样。K=50是常用值。太小则缺乏多样性，太大则可能引入噪声。</p>

<h4>4. Top-P（Nucleus）采样</h4>

<p>每步从累积概率刚好超过P的最小词集合中采样。P=0.9意味着保留刚好覆盖90%概率质量的词。比Top-K更灵活——根据上下文动态调整候选词数量。</p>

<pre><code>
推荐组合:
- 代码生成: T=0.2, top_p=0.95
- 日常对话: T=0.7, top_p=0.9
- 创意写作: T=0.9, top_p=0.95
- 事实问答: T=0.0（贪婪）, top_p=1.0
</code></pre>

<h4>5. 惩罚机制</h4>

<p><strong>重复惩罚（Repetition Penalty）</strong>：降低已经出现过的词的概率，减少重复。</p>
<p><strong>频率惩罚（Frequency Penalty）</strong>：根据词的出现频率降低概率，鼓励使用更多样化的词汇。</p>
<p><strong>存在惩罚（Presence Penalty）</strong>：只要出现过就降低概率，鼓励引入新话题。</p>

<pre><code>
OpenAI API调用示例:
response = client.chat.completions.create(
    model="gpt-4",
    messages=[{"role": "user", "content": "写一首关于秋天的诗"}],
    temperature=0.8,       # 中等创造性
    top_p=0.9,             # 核采样
    frequency_penalty=0.3, # 减少重复用词
    presence_penalty=0.2,  # 鼓励新内容
    max_tokens=200
)
</code></pre>

<h4>小结</h4>
<ul>
<li>Temperature是最重要的解码参数：低=确定，高=创造</li>
<li>Top-P采样是目前最主流的方案</li>
<li>惩罚参数可以有效减少重复，增加多样性</li>
<li>不同场景需要不同的解码策略组合</li>
</ul>`
    },
    'ch7-2': {
        title: '推理优化',
        subtitle: '进阶',
        difficulty: 'advanced',
        readTime: '25分钟',
        tags: ['推理加速', 'KV Cache'],
        content: `<h3>推理优化</h3>

<p>推理优化的目标只有一个：<strong>用最少的显存和计算，生成高质量的回复，越快越好</strong>。一个7B模型如果不做任何优化，在消费级GPU上可能需要几秒甚至十几秒才能生成一个回复——这对用户来说是不可接受的。</p>

<h4>1. KV Cache：避免重复计算</h4>

<p>这是推理优化中最重要的技术。自回归生成时，每生成一个新token，都需要重新计算所有历史token的Key和Value矩阵。KV Cache将已计算的K和V缓存起来，每次只计算新token的注意力。</p>

<pre><code>
无KV Cache: 生成第n个token需要 O(n^2) 计算
有KV Cache: 生成第n个token只需要 O(n) 计算

加速比随生成长度线性增加
生成长度500时，KV Cache可提速50-100x
</code></pre>

<h4>2. Flash Attention</h4>

<p>标准注意力机制需要在显存中存储一个 n x n 的注意力矩阵（n=序列长度）。当n=8192时，仅注意力矩阵就需要 8192x8192x2 = 128MB（FP16）。</p>

<p>Flash Attention通过分块（tiling）技术，将大矩阵计算分解为多个小块，避免将完整注意力矩阵写入显存。效果：显存降低到O(n)，速度提升2-4倍。</p>

<h4>3. 量化推理</h4>

<p>推理时使用低精度（INT8/INT4）可以大幅降低显存和计算需求：</p>
<ul>
<li>FP16: 14GB → INT8: 7GB → INT4: 3.5GB（7B模型）</li>
<li>llama.cpp的GGUF格式支持纯CPU推理</li>
<li>AWQ/GPTQ是最常用的4-bit量化方案</li>
</ul>

<h4>4. Speculative Decoding（投机解码）</h4>

<p>用一个小的"草稿模型"快速生成多个候选token，然后让大模型一次性验证。如果验证通过，一次前向传播就能生成多个token。在不损失任何精度的前提下，推理速度提升2-3倍。</p>

<h4>小结</h4>
<ul>
<li>KV Cache是推理优化的基石，避免重复计算历史token</li>
<li>Flash Attention让长序列推理的显存降低数倍</li>
<li>量化推理让大模型能在消费级硬件上运行</li>
<li>投机解码是当前最前沿的推理加速技术</li>
</ul>`
    },
    'ch7-3': {
        title: '服务部署',
        subtitle: '实用',
        difficulty: 'intermediate',
        readTime: '20分钟',
        tags: ['部署', '服务'],
        content: `<h3>服务部署</h3>

<p>将模型包装成API服务，需要考虑吞吐量、延迟、并发、容错等一系列工程问题。</p>

<h4>1. 部署架构</h4>
<pre><code>
用户请求 -> 负载均衡(Nginx/Traefik)
              |
        +-----+-----+
        |     |     |
    vLLM-1 vLLM-2 vLLM-3  (模型副本)
        |     |     |
        +-----+-----+
              |
        共享模型存储(NFS/S3)
</code></pre>

<h4>2. vLLM部署实战</h4>
<pre><code>
# 启动vLLM API服务
python -m vllm.entrypoints.openai.api_server \
    --model Qwen/Qwen2-7B-Instruct \
    --tensor-parallel-size 2 \
    --gpu-memory-utilization 0.9 \
    --max-model-len 8192 \
    --port 8000

# 调用方式与OpenAI API完全兼容
curl http://localhost:8000/v1/chat/completions \
    -H "Content-Type: application/json" \
    -d '{"model":"Qwen/Qwen2-7B-Instruct", "messages":[{"role":"user","content":"Hello!"}]}'
</code></pre>

<h4>3. 关键性能指标</h4>
<ul>
<li><strong>TTFT（首Token时间）</strong>：用户发送请求后收到第一个token的时间，理想值<500ms</li>
<li><strong>TPOT（每Token时间）</strong>：后续每个token的生成时间，理想值<50ms</li>
<li><strong>吞吐量</strong>：每秒能处理的请求数或生成的token数</li>
<li><strong>并发数</strong>：同时能处理的最大请求数</li>
</ul>

<h4>小结</h4>
<ul>
<li>vLLM是生产环境部署LLM的首选方案</li>
<li>TTFT<500ms、TPOT<50ms是流畅对话的及格线</li>
<li>多副本+负载均衡是实现高可用的标准做法</li>
</ul>`
    }
};
