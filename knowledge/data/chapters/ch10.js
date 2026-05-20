export const ch10Data = {
    ch10: {
        title: '会做大模型应用开发',
        subtitle: '开发',
        difficulty: 'advanced',
        readTime: '70分钟',
        tags: ['RAG', 'LangChain', 'Agent'],
        content: `<h3>会做大模型应用开发</h3>
<p>调用单个模型的API只是起点。构建真正有价值的AI应用，需要将模型与外部工具、知识库、多步推理结合起来。本章聚焦三个核心技术：RAG（检索增强生成）、LangChain等应用框架、以及AI Agent的构建。</p>

<h4>学习目标</h4>
<ul>
<li>掌握RAG系统的原理和完整实现流程</li>
<li>了解LangChain和LlamaIndex的核心抽象和使用方式</li>
<li>理解AI Agent的工作原理，能够构建简单的Agent应用</li>
</ul>`
    },
    'ch10-1': {
        title: 'RAG系统构建',
        subtitle: '核心',
        difficulty: 'advanced',
        readTime: '25分钟',
        tags: ['RAG', '向量数据库'],
        content: `<h3>RAG系统构建</h3>

<p>RAG（Retrieval-Augmented Generation）是目前最流行的LLM应用架构。它解决了大模型的两大痛点：知识截止日期和幻觉问题。将LLM与外部知识库结合，让模型能够基于最新、最相关的信息回答问题。</p>

<h4>1. RAG的工作原理</h4>
<pre><code>
用户问题: "2024年奥运会谁获得了男子百米冠军？"
    |
    v
LLM直接回答: "我的训练数据截止到2023年，无法回答..."
    X

RAG流程:
用户问题
    | 1. 将问题向量化
    v
检索阶段: 在知识库中找到最相关的文档片段
    | 2. 向量相似度搜索
    v
找到: "2024巴黎奥运会男子100米决赛，诺亚·莱尔斯夺冠..."
    |
    v
增强生成: prompt = "参考以下信息回答: {检索结果}

问题: {用户问题}"
    |
    v
LLM回答: "2024年巴黎奥运会男子百米冠军是美国选手诺亚·莱尔斯..."
    ✓ 基于最新信息，准确！
</code></pre>

<h4>2. 完整实现流程</h4>

<p><strong>Step 1: 文档处理</strong></p>
<pre><code>from langchain.document_loaders import TextLoader, PDFLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter

# 加载文档
loader = TextLoader("knowledge_base.txt")
documents = loader.load()

# 切分文档为小块（chunk）
text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,      # 每块500字符
    chunk_overlap=50,    # 块之间有50字符重叠
)
chunks = text_splitter.split_documents(documents)
print(f"共 {len(chunks)} 个文档块")
</code></pre>

<p><strong>Step 2: 向量化和存储</strong></p>
<pre><code>from langchain.embeddings import OpenAIEmbeddings
from langchain.vectorstores import Chroma

# 将文档块转换为向量
embeddings = OpenAIEmbeddings()

# 存入向量数据库
vectorstore = Chroma.from_documents(
    documents=chunks,
    embedding=embeddings,
    persist_directory="./chroma_db"
)
</code></pre>

<p><strong>Step 3: 检索+生成</strong></p>
<pre><code>from langchain.chains import RetrievalQA
from langchain.chat_models import ChatOpenAI

llm = ChatOpenAI(model="gpt-4", temperature=0)

qa_chain = RetrievalQA.from_chain_type(
    llm=llm,
    chain_type="stuff",  # 将所有检索结果拼接后一起发给LLM
    retriever=vectorstore.as_retriever(search_kwargs={"k": 4})
)

result = qa_chain.run("2024年奥运会百米冠军是谁？")
print(result)
</code></pre>

<h4>3. RAG优化技巧</h4>
<ul>
<li><strong>Chunk大小</strong>：太小缺乏上下文，太大检索不精确。500-1000字符是最佳区间</li>
<li><strong>检索策略</strong>：不仅是向量相似度，还可以结合关键词检索（BM25）做混合检索</li>
<li><strong>重排序（Re-ranking）</strong>：用更精确的模型对检索结果二次排序，提升Top-K质量</li>
<li><strong>引用来源</strong>：在prompt中要求模型引用具体文档片段，减少幻觉</li>
</ul>

<h4>小结</h4>
<ul>
<li>RAG = 检索（Retrieval） + 增强（Augmented） + 生成（Generation）</li>
<li>文档切分 -> 向量化 -> 相似度搜索 -> LLM生成</li>
<li>Chunk大小和检索策略是决定RAG质量的关键因素</li>
</ul>`
    },
    'ch10-2': {
        title: 'LangChain与LlamaIndex',
        subtitle: '框架',
        difficulty: 'intermediate',
        readTime: '25分钟',
        tags: ['LangChain', 'LlamaIndex'],
        content: `<h3>LangChain与LlamaIndex</h3>

<p>裸写LLM调用的代码很简单——几行requests就够了。但构建生产级应用时，你需要处理对话历史管理、工具调用、流式输出、错误重试等大量工程细节。LangChain和LlamaIndex就是为此而生的应用框架。</p>

<h4>1. LangChain核心抽象</h4>

<table>
<tr><th>组件</th><th>作用</th><th>示例</th></tr>
<tr><td>LLM/ChatModel</td><td>封装模型调用</td><td>ChatOpenAI, ChatAnthropic</td></tr>
<tr><td>PromptTemplate</td><td>管理提示词模板</td><td>ChatPromptTemplate</td></tr>
<tr><td>Chain</td><td>串联多个步骤</td><td>LLMChain, SequentialChain</td></tr>
<tr><td>Tool</td><td>定义模型可调用的工具</td><td>搜索、计算器、API调用</td></tr>
<tr><td>Agent</td><td>自主决策使用哪些工具</td><td>ReAct Agent, OpenAI Functions</td></tr>
<tr><td>Memory</td><td>管理对话历史</td><td>ConversationBufferMemory</td></tr>
</table>

<pre><code>from langchain.chat_models import ChatOpenAI
from langchain.prompts import ChatPromptTemplate
from langchain.schema import StrOutputParser

# 构建一个简单的翻译链
prompt = ChatPromptTemplate.from_template(
    "将以下文本翻译成{target_language}: {text}"
)
model = ChatOpenAI(model="gpt-4", temperature=0)
output_parser = StrOutputParser()

chain = prompt | model | output_parser  # LCEL声明式链

result = chain.invoke({
    "target_language": "日语",
    "text": "今天天气真好"
})
print(result)
</code></pre>

<h4>2. LlamaIndex：专注数据索引</h4>

<p>LlamaIndex专注于将各种数据源（文档、数据库、API）与LLM连接。核心概念：</p>
<ul>
<li><strong>数据连接器</strong>：从Notion、Slack、PDF等加载数据</li>
<li><strong>索引</strong>：将数据组织为高效的检索结构</li>
<li><strong>查询引擎</strong>：在索引上执行自然语言查询</li>
</ul>

<h4>3. 如何选择？</h4>
<ul>
<li><strong>LangChain</strong>：适合构建复杂Agent、多步工作流、工具集成</li>
<li><strong>LlamaIndex</strong>：适合构建搜索和检索系统、知识库问答</li>
<li><strong>两者可以组合使用</strong>：LlamaIndex做检索，LangChain做Agent编排</li>
</ul>

<h4>小结</h4>
<ul>
<li>LangChain提供了一套LLM应用开发的标准化抽象</li>
<li>LlamaIndex专注于数据索引和检索</li>
<li>LCEL（LangChain Expression Language）是声明式构建链的新范式</li>
</ul>`
    },
    'ch10-3': {
        title: '智能体(Agent)开发',
        subtitle: '前沿',
        difficulty: 'advanced',
        readTime: '25分钟',
        tags: ['Agent', '工具调用'],
        content: `<h3>智能体(Agent)开发</h3>

<p>AI Agent是2024年最热门的概念之一。与传统的"一问一答"不同，Agent能够自主规划、使用工具、多步推理，像人类一样完成复杂任务。</p>

<h4>1. Agent的核心能力</h4>
<pre><code>
用户: "帮我查一下北京今天的天气，如果下雨就提醒我带伞，然后用邮件发给我的助手"

Agent执行流程:
1. 调用天气API查询北京天气 -> "晴天，25度"
2. 判断：晴天，不需要带伞
3. 调用邮件API发送给助手
4. 回复用户："已查询北京天气为晴天25度，无需带伞，已发邮件通知助手"
</code></pre>

<h4>2. ReAct模式</h4>

<p>ReAct（Reasoning + Acting）是Agent最经典的范式：</p>
<pre><code>
循环:
  Thought: 思考下一步该做什么
  Action: 执行具体动作（调用工具）
  Observation: 观察结果
  ...重复直到任务完成...

示例:
Thought: 我需要查天气，先调用天气API
Action: weather_search("北京", "今天")
Observation: {"city":"北京","weather":"晴","temp":25}
Thought: 晴天不需要带伞，现在发邮件
Action: send_email("assistant@company.com", "今日天气通知", "晴天25度，无需带伞")
Observation: "邮件发送成功"
Final Answer: "已完成！北京今天晴天25度，已发邮件通知"
</code></pre>

<h4>3. 构建Agent的挑战</h4>
<ul>
<li><strong>可靠性</strong>：Agent可能陷入循环或调用错误的工具</li>
<li><strong>安全</strong>：Agent拥有执行能力（发邮件、操作数据库），需要权限控制</li>
<li><strong>成本</strong>：多步推理意味着多次LLM调用，成本是单次调用的数倍</li>
<li><strong>可观测性</strong>：需要日志记录每一步的思考、行动和结果</li>
</ul>

<h4>4. 未来方向</h4>
<ul>
<li><strong>多Agent协作</strong>：多个Agent分工合作完成复杂任务</li>
<li><strong>代码Agent</strong>：让Agent写代码并执行来解决任务</li>
<li><strong>GUI Agent</strong>：Agent操作图形界面完成任务</li>
</ul>

<h4>小结</h4>
<ul>
<li>Agent = LLM决策 + 工具调用 + 多步循环</li>
<li>ReAct是最经典的Agent推理范式</li>
<li>可靠性、安全性和成本是Agent落地的三大挑战</li>
</ul>`
    }
};
