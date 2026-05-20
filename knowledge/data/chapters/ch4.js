export const ch4Data = {
    ch4: {
        title: 'AI算力基础',
        subtitle: '算力',
        difficulty: 'intro',
        readTime: '60分钟',
        tags: ['GPU', '算力', '硬件'],
        content: `<h3>AI算力基础</h3>
<p>2024年，训练一个GPT-4级别的大模型需要上万张H100 GPU连续运行数月，电费以千万美元计。算力，已经成为AI竞争最核心的战略资源。本章带你深入理解GPU架构、CUDA编程模型、分布式训练和模型优化部署——这些是将AI研究转化为实际生产力的"最后一公里"。</p>

<h4>核心问题</h4>
<ul>
<li>为什么GPU比CPU更适合AI计算？</li>
<li>CUDA是什么？开发者需要掌握到什么程度？</li>
<li>千亿参数模型如何在成千上万张GPU上协同训练？</li>
<li>训练好的模型如何部署才能低延迟、高吞吐地服务用户？</li>
</ul>

<h4>学习目标</h4>
<ul>
<li>理解GPU与CPU的架构差异及其对AI计算的影响</li>
<li>掌握CUDA编程的核心概念（核函数、线程层次、内存层次）</li>
<li>理解数据并行、模型并行、流水线并行等分布式策略</li>
<li>了解模型量化和推理优化的基本方法</li>
</ul>`
    },
    'ch4-1': {
        title: 'GPU与CUDA',
        subtitle: '基础',
        difficulty: 'intro',
        readTime: '25分钟',
        tags: ['GPU', 'CUDA'],
        content: `<h3>GPU与CUDA</h3>

<p>为什么一块显卡（GPU）会比一个几十核的CPU更适合AI计算？答案在于架构设计哲学的根本不同。</p>

<h4>1. CPU vs GPU：两种计算哲学</h4>

<table>
<tr><th>特性</th><th>CPU</th><th>GPU</th></tr>
<tr><td>核心数</td><td>8-64个强大核心</td><td>数千个简单核心</td></tr>
<tr><td>设计目标</td><td>低延迟，处理复杂逻辑</td><td>高吞吐，海量并行计算</td></tr>
<tr><td>擅长</td><td>分支预测、乱序执行、复杂控制流</td><td>大规模矩阵乘法、浮点运算</td></tr>
<tr><td>类比</td><td>一辆法拉利（快但只有一辆）</td><td>一千辆摩托车（每辆慢但总量大）</td></tr>
</table>

<p>神经网络的训练和推理，本质上就是数万亿次矩阵乘法和加法——这正是GPU的舒适区。一个典型的矩阵乘法 (m,k) x (k,n) 需要 m*n*k 次乘加运算，这些运算彼此独立，可以完美并行。</p>

<h4>2. CUDA编程模型</h4>

<p><strong>CUDA（Compute Unified Device Architecture）</strong> 是NVIDIA的并行计算平台和编程模型。它允许开发者直接用C/C++/Python编写在GPU上运行的代码。</p>

<p>核心概念：</p>
<ul>
<li><strong>核函数（Kernel）</strong>：在GPU上并行执行的函数，用__global__声明</li>
<li><strong>线程层次</strong>：线程 -> 线程块 -> 网格，三级组织</li>
<li><strong>内存层次</strong>：全局内存 -> 共享内存 -> 寄存器，越近越快但越小</li>
</ul>

<pre><code>// CUDA C 示例：向量加法
__global__ void vectorAdd(float* a, float* b, float* c, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        c[idx] = a[idx] + b[idx];
    }
}

int main() {
    int n = 1 << 20;  // 一百万个元素
    // ... 分配内存，拷贝数据 ...
    int threadsPerBlock = 256;
    int blocksPerGrid = (n + 255) / 256;
    vectorAdd<<<blocksPerGrid, threadsPerBlock>>>(d_a, d_b, d_c, n);
    // CUDA自动将工作分配到数千个线程上并行执行
}
</code></pre>

<p>对于大多数AI开发者来说，不需要手写CUDA——PyTorch/TensorFlow已经在底层帮你调用了高度优化的cuBLAS、cuDNN等CUDA库。但理解CUDA的基本概念有助于调试性能问题和理解显存管理。</p>

<h4>3. GPU显存管理</h4>

<p>显存（VRAM）是GPU上最稀缺的资源。一块H100有80GB显存，听起来很多，但一个70B参数的LLaMA模型以FP16精度加载就需要约140GB——已经超过单卡容量。</p>

<pre><code>
显存占用粗略公式：
模型参数: P * bytes_per_param
    FP32: 4 bytes
    FP16/BF16: 2 bytes
    INT8: 1 byte
    INT4: 0.5 byte

优化器状态: P * 8~12 bytes (Adam需要存动量和方差)
梯度: P * bytes_per_param
激活值: 取决于batch_size和序列长度

示例：7B模型，FP16训练，batch=1, seq=512
  模型: 7B * 2 = 14GB
  优化器: 7B * 8 = 56GB (Adam)
  梯度: 7B * 2 = 14GB
  激活: ~5GB
  总计: ~89GB — 需要至少2张H100
</code></pre>

<h4>4. GPU选型指南</h4>

<table>
<tr><th>GPU</th><th>显存</th><th>FP16算力</th><th>适合场景</th></tr>
<tr><td>RTX 4090</td><td>24GB</td><td>82.6 TFLOPS</td><td>个人实验、小模型微调</td></tr>
<tr><td>A100 80GB</td><td>80GB</td><td>312 TFLOPS</td><td>中等规模训练、推理</td></tr>
<tr><td>H100</td><td>80GB</td><td>989 TFLOPS</td><td>大规模训练、生产推理</td></tr>
<tr><td>H200</td><td>141GB</td><td>989 TFLOPS</td><td>超大模型推理</td></tr>
<tr><td>B200</td><td>192GB</td><td>2250 TFLOPS</td><td>下一代训练旗舰</td></tr>
</table>

<p><strong>选购建议</strong>：个人开发者从RTX 4090起步；小团队用A100 80GB；企业级训练用H100集群。云GPU（AWS/AutoDL/Lambda Labs）是按需使用的经济选择。</p>

<h4>小结</h4>
<ul>
<li>GPU的核心优势：数千个简单核心并行做矩阵运算</li>
<li>CUDA是连接上层框架和底层硬件的桥梁</li>
<li>显存是最稀缺的资源，决定能跑多大的模型</li>
<li>选GPU核心看三点：显存大小、FP16算力、互联带宽</li>
</ul>`
    },
    'ch4-2': {
        title: '分布式训练',
        subtitle: '进阶',
        difficulty: 'advanced',
        readTime: '25分钟',
        tags: ['分布式', '并行训练'],
        content: `<h3>分布式训练</h3>

<p>单个GPU放不下千亿参数的模型。分布式训练是解决这一问题的唯一途径——把模型和数据拆分到多张GPU甚至多台机器上协同计算。理解分布式训练策略，是进入大规模AI开发的敲门砖。</p>

<h4>1. 数据并行（Data Parallelism）</h4>

<p><strong>最简单也最常用的并行策略</strong>。每张GPU持有完整的模型副本，但处理不同的数据批次。每步训练后，所有GPU的梯度求平均，更新各自副本。</p>

<pre><code>
工作原理：
GPU 0: forward/backward on batch[0] -> grad_0
GPU 1: forward/backward on batch[1] -> grad_1
...
All-Reduce: avg_grad = (grad_0 + grad_1 + ...) / N
每张GPU用avg_grad更新权重

PyTorch实现（一行代码）:
model = torch.nn.DataParallel(model)  # 单机多卡
model = torch.nn.parallel.DistributedDataParallel(model)  # 推荐
</code></pre>

<p><strong>限制</strong>：每张GPU必须能放下完整模型。对于70B+的大模型，单卡放不下，需要模型并行。</p>

<h4>2. 模型并行（Model Parallelism）</h4>

<p><strong>张量并行（Tensor Parallelism）</strong>：将单层网络的权重矩阵切分到多张GPU。比如一个 4096x4096 的矩阵，切成4块 4096x1024，每张GPU算一块。</p>

<p><strong>流水线并行（Pipeline Parallelism）</strong>：将模型按层切分。GPU 0负责第1-10层，GPU 1负责第11-20层……数据像流水线一样依次经过各GPU。</p>

<pre><code>
流水线并行示意（4张GPU，40层模型）:
GPU 0: Layers 1-10
GPU 1: Layers 11-20
GPU 2: Layers 21-30
GPU 3: Layers 31-40

Micro-batch 0: GPU0 -> GPU1 -> GPU2 -> GPU3 (前向)
Micro-batch 1:       GPU0 -> GPU1 -> GPU2 -> GPU3
Micro-batch 2:             GPU0 -> GPU1 -> GPU2 -> GPU3
...
通过流水线调度，减少GPU空闲时间
</code></pre>

<h4>3. 混合并行（3D Parallelism）</h4>

<p>现代大模型训练通常结合三种策略：</p>
<pre><code>
GPT-3 (175B) 训练配置:
- 数据并行: 64路 (64份数据副本)
- 流水线并行: 8路 (模型纵向切8段)
- 张量并行: 6路 (每层横向切6块)
- 总GPU数: 64 x 8 x 6 = 3072 张GPU
</code></pre>

<h4>4. 通信与互联</h4>

<p>分布式训练的性能瓶颈往往不在计算，而在<strong>GPU之间的通信</strong>。关键指标：</p>
<ul>
<li><strong>NVLink</strong>：GPU之间的高速直连（A100: 600GB/s）</li>
<li><strong>NVSwitch</strong>：让多张GPU全互联，消除通信瓶颈</li>
<li><strong>InfiniBand</strong>：节点间的高速网络（400GB/s+）</li>
</ul>

<p>这也是为什么云服务商推出8xA100、8xH100的整机实例——这些GPU通过NVSwitch全互联，通信效率远高于普通网络。</p>

<h4>5. ZeRO优化（DeepSpeed）</h4>

<p>微软的DeepSpeed库通过<strong>ZeRO（Zero Redundancy Optimizer）</strong> 大幅降低了每张GPU的显存需求：</p>
<ul>
<li>ZeRO-1：优化器状态分片 → 显存需求降4x</li>
<li>ZeRO-2：梯度分片 → 再降2x</li>
<li>ZeRO-3：参数分片 → 再降Nx（N=GPU数）</li>
</ul>

<pre><code># DeepSpeed ZeRO-3 配置示例
# 用8张A100跑70B模型训练
{
    "zero_optimization": {
        "stage": 3,
        "offload_optimizer": {
            "device": "cpu"  # 将优化器状态卸载到CPU
        },
        "offload_param": {
            "device": "cpu"  # 将参数也卸载到CPU
        }
    }
}
</code></pre>

<h4>小结</h4>
<ul>
<li>数据并行 = 每GPU完整模型+不同数据，最简单</li>
<li>模型并行 = 切分模型到多GPU，大模型必备</li>
<li>3D并行 = 三种策略叠加，训练千亿参数的标配</li>
<li>DeepSpeed ZeRO-3能让8张A100跑70B模型训练</li>
</ul>`
    },
    'ch4-3': {
        title: '优化与部署',
        subtitle: '实用',
        difficulty: 'intermediate',
        readTime: '25分钟',
        tags: ['推理', '量化', '部署'],
        content: `<h3>优化与部署</h3>

<p>训练好一个模型只是完成了20%的工作。将模型部署到生产环境，以低延迟、高吞吐、低成本的方式服务用户——这才是真正的工程挑战。</p>

<h4>1. 模型量化：以小博大</h4>

<p><strong>量化（Quantization）</strong> 将模型参数从高精度（FP16/FP32）压缩到低精度（INT8/INT4），大幅减少显存占用和计算量，同时精度损失极小。</p>

<table>
<tr><th>精度</th><th>每参数大小</th><th>7B模型大小</th><th>精度损失</th></tr>
<tr><td>FP32</td><td>4 bytes</td><td>28 GB</td><td>0% (基准)</td></tr>
<tr><td>FP16</td><td>2 bytes</td><td>14 GB</td><td>可忽略</td></tr>
<tr><td>INT8</td><td>1 byte</td><td>7 GB</td><td>&lt; 1%</td></tr>
<tr><td>INT4 (GPTQ/AWQ)</td><td>0.5 byte</td><td>3.5 GB</td><td>1-3%</td></tr>
</table>

<pre><code># 使用bitsandbytes做4-bit量化加载
from transformers import AutoModelForCausalLM, BitsAndBytesConfig

quant_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_compute_dtype=torch.float16,
    bnb_4bit_quant_type="nf4"
)

model = AutoModelForCausalLM.from_pretrained(
    "meta-llama/Llama-2-7b-hf",
    quantization_config=quant_config,
    device_map="auto"
)
# 7B模型从14GB降到约4GB，可在单张RTX 4090上运行
</code></pre>

<h4>2. 推理优化技术</h4>

<p><strong>KV Cache</strong>：Transformer自回归生成时，每个新token需要计算所有历史token的注意力。KV Cache缓存历史的Key和Value矩阵，避免重复计算——这是推理加速最重要的技术。</p>

<p><strong>Flash Attention</strong>：标准注意力计算需要O(n^2)的显存（存储注意力矩阵）。Flash Attention通过分块计算避免了将完整注意力矩阵写入显存，显存降低数倍，速度提升2-4倍。</p>

<p><strong>Continuous Batching</strong>：传统批处理需要等所有请求完成才能处理下一批。Continuous Batching允许一个请求完成后立即插入新请求，GPU利用率大幅提升。</p>

<h4>3. 主流推理框架</h4>

<table>
<tr><th>框架</th><th>特点</th><th>适用场景</th></tr>
<tr><td><strong>vLLM</strong></td><td>PagedAttention + Continuous Batching，吞吐极高</td><td>生产API服务（最推荐）</td></tr>
<tr><td><strong>llama.cpp</strong></td><td>C++实现，纯CPU可跑，支持GGUF量化格式</td><td>边缘设备、个人电脑、本地运行</td></tr>
<tr><td><strong>TGI</strong></td><td>HuggingFace官方，支持张量并行</td><td>HuggingFace生态集成</td></tr>
<tr><td><strong>TensorRT-LLM</strong></td><td>NVIDIA官方，极致优化，但配置复杂</td><td>追求极致吞吐的企业场景</td></tr>
</table>

<pre><code># vLLM启动一个兼容OpenAI API的推理服务
python -m vllm.entrypoints.openai.api_server \
    --model meta-llama/Llama-2-7b-hf \
    --tensor-parallel-size 2 \
    --max-model-len 4096

# 然后像调用OpenAI API一样使用
from openai import OpenAI
client = OpenAI(base_url="http://localhost:8000/v1", api_key="not-needed")
response = client.chat.completions.create(
    model="meta-llama/Llama-2-7b-hf",
    messages=[{"role": "user", "content": "Hello!"}]
)
</code></pre>

<h4>4. 部署架构考量</h4>

<p>从单机到集群，部署架构决定了服务的可用性和成本：</p>
<ul>
<li><strong>延迟 vs 吞吐</strong>：实时对话需要低延迟（&lt; 500ms首token），批量处理需要高吞吐</li>
<li><strong>负载均衡</strong>：多副本 + 模型路由器分发请求</li>
<li><strong>模型版本管理</strong>：A/B测试、金丝雀发布、模型热更新</li>
<li><strong>监控告警</strong>：GPU利用率、延迟P50/P99、错误率、token生成速度</li>
</ul>

<h4>小结</h4>
<ul>
<li>4-bit量化让7B模型能在消费级GPU上运行</li>
<li>vLLM是当前生产环境推理框架的首选</li>
<li>KV Cache + Flash Attention = 推理加速的核心技术组合</li>
<li>部署不只是启动服务，还要考虑延迟、吞吐、监控、灰度发布</li>
</ul>`
    }
};
