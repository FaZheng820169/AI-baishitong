export const ch8Data = {
    ch8: {
        title: '会用AI大模型',
        subtitle: '实用',
        difficulty: 'intro',
        readTime: '60分钟',
        tags: ['提示工程', '应用', '实践'],
        content: `<h3>会用AI大模型</h3>
<p>前面几章讲了很多理论和技术，但最终都要回归到一个最核心的问题：<strong>怎么用好大模型？</strong> 本章聚焦实际使用——从提示词工程到常见应用场景，再到安全和伦理考量。这些技能不仅对开发者有用，对任何想用AI提升工作效率的人都至关重要。</p>

<h4>学习目标</h4>
<ul>
<li>掌握提示词工程的核心技巧和最佳实践</li>
<li>了解大模型在写作、编程、分析等场景的最佳用法</li>
<li>理解大模型的安全风险和伦理边界</li>
</ul>`
    },
    'ch8-1': {
        title: '提示工程',
        subtitle: '核心',
        difficulty: 'intro',
        readTime: '25分钟',
        tags: ['提示词', 'Prompt Engineering'],
        content: `<h3>提示工程</h3>

<p>提示工程（Prompt Engineering）是设计和优化输入文本以引导LLM生成期望输出的实践。用好提示词，普通的模型也能产生出色的结果；用不好，最强的模型也可能输出垃圾。</p>

<h4>1. 提示词的核心原则</h4>

<p><strong>原则一：清晰明确 > 简洁模糊</strong></p>
<pre><code>
差: "写一篇关于AI的文章"
好: "写一篇800字的科普文章，介绍大语言模型的工作原理，面向非技术读者，包含至少3个具体例子"
</code></pre>

<p><strong>原则二：给模型"角色"和"约束"</strong></p>
<pre><code>
差: "帮我改写这段代码"
好: "你是一位资深Python工程师。请审查以下代码的性能和安全性，给出具体的改进建议。不要直接重写整个代码，只指出问题和优化方向。"
</code></pre>

<p><strong>原则三：提供示例（Few-Shot）</strong></p>
<pre><code>
"将以下句子翻译为英文，保持原意和语气：

示例1: '今天天气真好' -> 'The weather is really nice today'
示例2: '我想吃火锅' -> 'I want to eat hot pot'

现在请翻译: '这本书非常有意思'"
</code></pre>

<h4>2. 高级提示技巧</h4>

<p><strong>思维链（Chain-of-Thought）</strong>：让模型"一步步思考"：</p>
<pre><code>
不用CoT: "小明有5个苹果，给了小红2个，又买了3个，现在有几个？"
模型可能直接瞎猜

用CoT: "小明有5个苹果，给了小红2个，又买了3个，现在有几个？请一步一步推理。"
模型会输出: "最初有5个，给小红2个后剩3个，买3个后共有6个。答案是6。"
准确率大幅提升！
</code></pre>

<p><strong>结构化输出</strong>：明确指定输出格式：</p>
<pre><code>
"请分析以下文本的情感，以JSON格式输出：
{
    'sentiment': 'positive/negative/neutral',
    'confidence': 0-100,
    'key_phrases': ['...'],
    'summary': '...'
}

文本: '今天在公司完成了一个大项目，感觉很开心！'"
</code></pre>

<h4>3. 常见陷阱</h4>
<ul>
<li><strong>幻觉（Hallucination）</strong>：模型会自信地编造不存在的事实。对策：要求引用来源，对不确定的内容说"据我所知"</li>
<li><strong>提示注入</strong>：用户输入可能"劫持"系统提示。对策：将用户输入用分隔符包裹，不与系统提示混合</li>
<li><strong>上下文窗口溢出</strong>：长对话可能超出模型的上下文限制。对策：定期总结，滑窗保留最近N轮对话</li>
</ul>

<h4>小结</h4>
<ul>
<li>好的提示词 = 清晰的角色 + 具体的约束 + 示例引导 + 输出格式</li>
<li>思维链（CoT）是提升推理准确率最有效的技巧</li>
<li>提示工程不是"魔法"，而是一种系统化的输入设计方法</li>
</ul>`
    },
    'ch8-2': {
        title: '常见应用场景',
        subtitle: '实用',
        difficulty: 'intro',
        readTime: '25分钟',
        tags: ['写作', '编程', '分析'],
        content: `<h3>常见应用场景</h3>

<p>大模型的应用场景远不止聊天。以下是最实用、最高频的几种用法，每种都配有推荐的提示词模板。</p>

<h4>1. 内容创作</h4>

<p>最适合AI的领域之一，覆盖写作、翻译、润色、总结等：</p>
<ul>
<li><strong>博客/文章</strong>：提供大纲和风格要求，让模型生成初稿，然后人工修改</li>
<li><strong>翻译</strong>：GPT-4的翻译质量已接近专业译者（尤其是常见语言对）</li>
<li><strong>润色</strong>："请帮我润色这段文字，使其更加简洁专业"</li>
<li><strong>总结</strong>："请用3句话总结以下会议纪要的核心内容"</li>
</ul>

<h4>2. 编程辅助</h4>

<p>编程是LLM最擅长的领域之一。GPT-4的HumanEval评分已超过大多数人类初级程序员。</p>
<ul>
<li><strong>代码生成</strong>："用Python实现一个带LRU缓存的HTTP客户端"</li>
<li><strong>Bug修复</strong>：粘贴报错信息和相关代码，让模型诊断</li>
<li><strong>代码审查</strong>："请审查这段代码的安全性和性能问题"</li>
<li><strong>技术选型</strong>："对于高并发实时通信，WebSocket vs SSE vs gRPC怎么选？"</li>
</ul>

<h4>3. 数据分析</h4>
<ul>
<li><strong>数据解释</strong>："请分析这份销售数据，找出三个最显著的趋势"</li>
<li><strong>SQL生成</strong>："请写一个SQL查询，找出过去30天消费超过1000元的用户"</li>
<li><strong>报告生成</strong>：提供数据和模板，让模型生成分析报告</li>
</ul>

<h4>4. 学习与教育</h4>
<ul>
<li><strong>概念解释</strong>："请用小学生能听懂的语言解释什么是区块链"</li>
<li><strong>练习出题</strong>："给我出5道Python中级难度的练习题，涵盖列表推导和装饰器"</li>
<li><strong>对话练习</strong>："你扮演面试官，对我进行Python后端开发岗位的技术面试"</li>
</ul>

<h4>5. 头脑风暴与创意</h4>
<ul>
<li><strong>产品创意</strong>："给我10个AI+教育的创业点子"</li>
<li><strong>标题生成</strong>："为这篇AI技术文章生成5个吸引眼球的标题"</li>
<li><strong>角色构建</strong>："帮我设计一个赛博朋克世界的反派角色"</li>
</ul>

<h4>小结</h4>
<ul>
<li>编程和写作是LLM最成熟的两大应用领域</li>
<li>最好的使用方式是AI辅助+人工审核，而非完全替代</li>
<li>场景越具体、约束越明确，AI输出质量越高</li>
</ul>`
    },
    'ch8-3': {
        title: '安全与伦理',
        subtitle: '重要',
        difficulty: 'intro',
        readTime: '20分钟',
        tags: ['安全', '伦理'],
        content: `<h3>安全与伦理</h3>

<p>能力越大，责任越大。大模型的强大能力也带来了安全风险和伦理挑战。理解这些问题，是负责任地使用AI的基础。</p>

<h4>1. 主要安全风险</h4>

<table>
<tr><th>风险</th><th>描述</th><th>对策</th></tr>
<tr><td>幻觉</td><td>模型编造不存在的"事实"</td><td>交叉验证、要求引用来源、人工审核关键信息</td></tr>
<tr><td>偏见</td><td>训练数据中的社会偏见被模型放大</td><td>多样化训练数据、偏见检测、输出过滤</td></tr>
<tr><td>隐私泄露</td><td>训练数据可能包含个人信息</td><td>数据脱敏、不输入敏感信息、本地部署</td></tr>
<tr><td>滥用</td><td>用于生成虚假信息、垃圾邮件等</td><td>内容审核、使用限制、水印技术</td></tr>
<tr><td>提示注入</td><td>绕过安全限制的恶意提示</td><td>输入过滤、多层安全检测</td></tr>
</table>

<h4>2. 伦理原则</h4>
<ul>
<li><strong>透明</strong>：明确标注AI生成内容，不冒充人类</li>
<li><strong>公平</strong>：检测和减少模型偏见，公平对待所有用户</li>
<li><strong>隐私</strong>：不收集和使用未经授权的个人信息</li>
<li><strong>问责</strong>：AI系统的开发者对系统行为负责</li>
<li><strong>安全</strong>：确保AI系统不会被用于有害目的</li>
</ul>

<h4>3. 实践建议</h4>
<ul>
<li>永远不要输入密码、API Key、身份证号等敏感信息</li>
<li>对AI生成的医疗、法律、金融建议保持警惕，必须找专业人士确认</li>
<li>在关键业务场景中，AI输出应该经过人工审核</li>
<li>了解你所使用AI服务的隐私政策</li>
</ul>

<h4>小结</h4>
<ul>
<li>幻觉和安全是LLM使用中最需要警惕的两大问题</li>
<li>AI辅助+人工审核是当前最负责任的使用方式</li>
<li>保护隐私：绝不输入敏感信息</li>
</ul>`
    }
};
