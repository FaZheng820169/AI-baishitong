export const ch9Data = {
    ch9: {
        title: '会模型部署和集成',
        subtitle: '部署',
        difficulty: 'intermediate',
        readTime: '55分钟',
        tags: ['部署', 'API', '集成'],
        content: `<h3>会模型部署和集成</h3>
<p>训练好的模型只有部署到生产环境，才能真正产生价值。本章涵盖API封装、容器化部署、与现有系统的集成——这是AI从实验室走向产品的关键步骤。</p>

<h4>学习目标</h4>
<ul>
<li>掌握将模型封装为API服务的方法</li>
<li>理解Docker容器化部署和Kubernetes编排</li>
<li>了解模型在业务系统中的集成模式和最佳实践</li>
</ul>`
    },
    'ch9-1': {
        title: 'API封装与服务',
        subtitle: '核心',
        difficulty: 'intermediate',
        readTime: '25分钟',
        tags: ['API', 'FastAPI', '服务'],
        content: `<h3>API封装与服务</h3>

<p>将模型封装为API是最常见的部署方式。用户通过HTTP请求调用模型，模型返回JSON格式的推理结果。</p>

<h4>1. FastAPI构建模型服务</h4>
<pre><code>from fastapi import FastAPI
from pydantic import BaseModel
from transformers import pipeline
import torch

app = FastAPI(title="LLM Inference API")

# 加载模型（全局，服务启动时加载一次）
device = "cuda" if torch.cuda.is_available() else "cpu"
model = pipeline("text-generation", model="gpt2", device=device)

class ChatRequest(BaseModel):
    prompt: str
    max_length: int = 100
    temperature: float = 0.7

class ChatResponse(BaseModel):
    generated_text: str
    tokens_used: int

@app.post("/generate", response_model=ChatResponse)
async def generate(request: ChatRequest):
    result = model(
        request.prompt,
        max_length=request.max_length,
        temperature=request.temperature,
        do_sample=True
    )
    return ChatResponse(
        generated_text=result[0]["generated_text"],
        tokens_used=len(result[0]["generated_text"].split())
    )

@app.get("/health")
async def health():
    return {"status": "ok", "device": device}
</code></pre>

<h4>2. 模型服务的关键考量</h4>
<ul>
<li><strong>异步处理</strong>：使用FastAPI的异步支持处理并发请求</li>
<li><strong>请求队列</strong>：当请求超过GPU容量时，排队等待而非直接拒绝</li>
<li><strong>超时设置</strong>：长文本生成可能耗时数十秒，设置合理的超时</li>
<li><strong>速率限制</strong>：防止单个用户占用所有计算资源</li>
<li><strong>输入验证</strong>：检查prompt长度、内容合规性</li>
</ul>

<h4>小结</h4>
<ul>
<li>FastAPI是构建模型API服务的最佳选择</li>
<li>模型在服务启动时加载一次，全局复用</li>
<li>生产环境必须考虑并发、超时、速率限制</li>
</ul>`
    },
    'ch9-2': {
        title: '容器化与编排',
        subtitle: '进阶',
        difficulty: 'advanced',
        readTime: '20分钟',
        tags: ['Docker', 'Kubernetes'],
        content: `<h3>容器化与编排</h3>

<p>容器化让模型服务可以"一次构建，到处运行"。Kubernetes则负责在多台机器上自动调度、扩缩容和管理这些容器。</p>

<h4>1. Docker化模型服务</h4>
<pre><code>FROM pytorch/pytorch:2.0.1-cuda11.7-cudnn8-runtime

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .

EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
</code></pre>

<h4>2. Kubernetes部署</h4>
<p>Kubernetes的核心能力：自动扩缩容（HPA）、滚动更新（零停机）、服务发现、健康检查。对于模型服务，关键配置包括GPU资源请求、就绪探针（模型加载完成后才接受流量）、持久化存储（模型文件）。</p>

<h4>3. 成本优化</h4>
<ul>
<li><strong>Spot实例</strong>：使用云厂商的竞价实例，成本降低70%</li>
<li><strong>模型缓存</strong>：将模型预加载到共享存储，减少冷启动时间</li>
<li><strong>自动缩容</strong>：低峰期缩到最小副本数甚至缩到0</li>
</ul>

<h4>小结</h4>
<ul>
<li>Docker是模型部署的标准容器方案</li>
<li>Kubernetes适合多模型、大规模的部署场景</li>
<li>成本优化的两大法宝：Spot实例和自动缩容</li>
</ul>`
    },
    'ch9-3': {
        title: '系统集成',
        subtitle: '实用',
        difficulty: 'intermediate',
        readTime: '25分钟',
        tags: ['集成', '架构'],
        content: `<h3>系统集成</h3>

<p>模型API只是整个系统的一部分。如何将AI能力无缝集成到现有业务中，是架构设计的重要课题。</p>

<h4>1. 集成模式</h4>

<p><strong>同步调用</strong>：用户发起请求 -> 调用模型API -> 等待结果 -> 返回给用户。适合生成结果较快的场景（如分类、短文本生成）。</p>

<p><strong>异步回调</strong>：用户发起请求 -> 立即返回任务ID -> 后台调用模型 -> 完成后回调通知。适合长时任务（如长文生成、视频处理）。</p>

<p><strong>流式输出</strong>：模型边生成边返回，用户看到"打字机效果"。ChatGPT就使用这种模式——大幅提升感知响应速度。</p>

<h4>2. 典型架构</h4>
<pre><code>
前端 -> API网关 -> 业务服务 -> 模型服务
                  |              |
                  +-- 数据库     +-- 模型缓存
                  |
                  +-- 消息队列（异步任务）
</code></pre>

<h4>3. RAG集成</h4>
<p>模型本身的知识截止到训练日期。RAG（检索增强生成）将外部知识库与模型结合，实现实时知识检索：用户问题 -> 从知识库检索相关文档 -> 将文档+问题一起发给模型 -> 模型基于检索内容回答。这是企业AI应用最常见的集成模式。</p>

<h4>小结</h4>
<ul>
<li>同步=实时，异步=长任务，流式=最佳体验</li>
<li>RAG是将企业知识库与LLM结合的标准方案</li>
<li>消息队列是异步任务处理的基础设施</li>
</ul>`
    }
};
