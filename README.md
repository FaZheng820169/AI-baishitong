# AI百事通 🤖

> 你的AI世界入口 — 一站式探索人工智能的无限可能

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-6.0-brightgreen.svg)](CHANGELOG.md)
[![Pages](https://img.shields.io/badge/pages-16-orange.svg)]()

---

## 📋 项目简介

**AI百事通** 是一个综合性人工智能信息聚合平台，汇聚全球AI资源，提供：

- 🛠 **500+ AI工具** - 覆盖文本、图像、代码、语音、视频等领域
- 🧠 **50+ AI模型** - GPT-4、Claude、Gemini等主流大模型详细对比
- 🤖 **具身智能** - 人形机器人与AI硬件产品数据库
- 💾 **AI芯片** - GPU与AI加速器技术参数对比
- 🏗 **AI框架** - PyTorch、TensorFlow等开发框架评测
- 📊 **数据集** - 高质量训练数据集资源库
- 🏢 **AI公司** - 全球顶尖AI企业目录
- 📄 **研究论文** - 里程碑AI学术论文精选
- 📰 **AI资讯** - 每日更新的行业动态
- ⚖️ **AI政策** - 全球AI监管法规汇总
- 📚 **学习资源** - AI从入门到进阶的完整学习路径

---

## 🚀 快速开始

### 方法一：直接打开

```bash
# 克隆项目
git clone https://github.com/your-username/ai-baisitong.git
cd ai-baisitong/prototype

# 直接用浏览器打开
open index.html   # macOS
start index.html  # Windows
```

### 方法二：本地服务器（推荐）

```bash
cd prototype

# 使用 Node.js 内置服务器
node start-server.js

# 或使用 Python
python -m http.server 8080

# 访问 http://localhost:8080
```

---

## 📁 项目结构

```
prototype/
├── index.html              # 首页
├── tools.html              # AI工具库
├── models.html             # AI模型数据库
├── embodied.html           # 具身智能
├── chips.html              # AI芯片
├── frameworks.html         # AI框架
├── datasets.html           # 数据集
├── companies.html          # AI公司
├── papers.html             # 研究论文
├── news.html               # AI资讯
├── policies.html           # AI政策
├── resources.html          # 学习资源
├── categories.html         # 分类目录
├── login.html              # 用户登录
├── register.html           # 用户注册
├── profile.html            # 个人中心
│
├── styles/
│   └── main.css            # 全局样式（华为设计系统 v6.0）
│
├── scripts/
│   ├── app.js              # 主应用逻辑（分页、搜索、收藏等）
│   ├── ui-utils.js         # UI工具（深色模式、回到顶部、面包屑）
│   ├── db-tools.js         # AI工具数据库（500+条目）
│   ├── db-models.js        # AI模型数据库（50+条目）
│   ├── db-embodied.js      # 具身智能数据库（50+条目）
│   ├── db-chips.js         # AI芯片数据库（50+条目）
│   ├── db-frameworks.js    # AI框架数据库（50+条目）
│   ├── db-datasets.js      # 数据集数据库（50+条目）
│   ├── db-companies.js     # AI公司数据库（30+条目）
│   ├── db-papers.js        # 研究论文数据库（50+条目）
│   ├── db-news.js          # AI资讯数据库（100+条目）
│   ├── db-policies.js      # AI政策数据库（20+条目）
│   └── db-resources.js     # 学习资源数据库（50+条目）
│
├── sitemap.xml             # 网站地图
└── robots.txt              # 爬虫规则
```

---

## ✨ 核心功能

### 🎨 UI/UX 特性

| 功能 | 描述 |
|------|------|
| **深色模式** | 自动检测系统偏好，支持手动切换，偏好持久化 |
| **响应式设计** | 完美适配桌面（1280px+）、平板（768-1024px）、手机（<768px） |
| **回到顶部** | 平滑滚动，带动画的悬浮按钮 |
| **面包屑导航** | 所有子页面显示当前位置 |
| **页面过渡** | 优雅的进场动画与微交互 |
| **骨架屏** | 数据加载时的占位动画 |

### 🔍 交互功能

| 功能 | 描述 |
|------|------|
| **全局搜索** | 实时搜索所有AI工具、模型、资讯 |
| **多维筛选** | 按类别、标签、时间等多维度过滤 |
| **分页加载** | 大数据量页面智能分页 |
| **收藏/点赞** | 本地存储的收藏和点赞功能 |
| **用户系统** | 登录/注册/个人资料管理 |

### ⚡ 性能优化

| 优化点 | 方案 |
|--------|------|
| **懒加载** | 图片延迟加载 |
| **防抖搜索** | 300ms防抖避免频繁请求 |
| **虚拟滚动** | 长列表性能优化 |
| **CSS变量** | 统一设计令牌，减少重复 |
| **错误处理** | 全局错误捕获，优雅降级 |

### ♿ 可访问性

- WCAG 2.1 AA 标准
- 完整的 ARIA 标签
- 键盘导航支持
- 高对比度模式
- 减少动画（`prefers-reduced-motion`）
- 语义化 HTML 标签

---

## 🛠 技术栈

- **前端**：原生 HTML5 + CSS3 + JavaScript（ES6+）
- **设计系统**：自定义CSS变量（华为科技风格）
- **图标**：Font Awesome 6
- **字体**：Inter（Google Fonts）
- **构建**：无需构建工具，纯静态页面

---

## 📦 数据说明

所有数据存储在 `scripts/db-*.js` 文件中，以 `window.ai*Database` 全局变量暴露：

```javascript
// 示例：AI工具数据
window.aiToolsDatabase = [
    {
        id: "chatgpt",
        name: "ChatGPT",
        description: "OpenAI开发的对话式AI助手",
        category: "文本生成",
        tags: ["对话AI", "写作辅助", "问答"],
        url: "https://chat.openai.com",
        free: false,
        featured: true,
        // ...
    }
];
```

---

## 🎯 设计原则

1. **数据驱动**：内容与展示分离，易于扩展
2. **渐进增强**：核心功能不依赖JavaScript，JS提供增强体验
3. **性能优先**：懒加载、防抖、虚拟滚动
4. **可访问性**：WCAG 2.1 AA 标准
5. **深色模式**：尊重用户系统偏好

---

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE)

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

<div align="center">
  <p>Built with ❤️ by AI百事通团队</p>
  <p>© 2026 AI百事通. All rights reserved.</p>
</div>
