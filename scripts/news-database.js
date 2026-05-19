/**
 * AI百事通 - AI资源导航数据库
 * 涵盖：算力平台、数据资源、模型开发、应用工具、学习社区等
 * 使用真实logo图标
 * 最后更新：2026-05-16
 */

window.aiResourcesDatabase = {
    // ==================== 算力平台 ====================
    computing: {
        title: '算力平台',
        icon: 'fa-microchip',
        color: '#FF6B6B',
        resources: [
            {
                name: 'NVIDIA GPU Cloud',
                url: 'https://ngc.nvidia.com',
                description: 'NVIDIA官方GPU云平台，提供A100、H100等高端GPU',
                tags: ['GPU云', '深度学习'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Nvidia_logo.svg/480px-Nvidia_logo.svg.png'
            },
            {
                name: 'AWS EC2',
                url: 'https://aws.amazon.com/ec2',
                description: '亚马逊云GPU实例，P4d、P3等高性能计算实例',
                tags: ['云计算', 'GPU实例'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/640px-Amazon_Web_Services_Logo.svg.png'
            },
            {
                name: 'Google Cloud TPU',
                url: 'https://cloud.google.com/tpu',
                description: 'Google TPU云服务，专为机器学习优化',
                tags: ['TPU', '云计算'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/480px-Google_2015_logo.svg.png'
            },
            {
                name: 'Azure ND',
                url: 'https://azure.microsoft.com/virtual-machines/n-series',
                description: '微软Azure GPU虚拟机，NC、ND系列',
                tags: ['GPU云', '云计算'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Microsoft_Azure_Logo.svg'
            },
            {
                name: '阿里云PAI',
                url: 'https://www.aliyun.com/product/pai',
                description: '阿里云机器学习平台，GPU和FPGA集群',
                tags: ['机器学习', 'GPU云'],
                logo: 'https://img.alicdn.com/tfs/TB1gMWoX5LaK1RjtjO0CXXbmVXa-259-64.png'
            },
            {
                name: '华为云ModelArts',
                url: 'https://www.huaweicloud.com/product/modelarts',
                description: '华为云AI开发平台，支持多种GPU和Ascend芯片',
                tags: ['AI平台', '国产'],
                logo: 'https://www.huaweicloud.com/favicon.ico'
            },
            {
                name: '腾讯云TI',
                url: 'https://cloud.tencent.com/product/ti',
                description: '腾讯云TI平台，弹性GPU服务',
                tags: ['AI平台', 'GPU云'],
                logo: 'https://cloud.tencent.com/qcloud/tencentcloudPortal-fe/src/images/logo.png'
            },
            {
                name: '百度智能云',
                url: 'https://cloud.baidu.com/product.html',
                description: '百度AI云服务，昆仑芯支持',
                tags: ['AI平台', '国产'],
                logo: 'https://bce.baidu.com/favicon.ico'
            },
            {
                name: 'Lambda Labs',
                url: 'https://lambdalabs.com',
                description: '专业深度学习GPU云，H100、A100',
                tags: ['GPU云', '深度学习'],
                logo: 'https://lambdalabs.com/images/lambda-logo.svg'
            },
            {
                name: 'Vast.ai',
                url: 'https://vast.ai',
                description: '低成本GPU租赁市场',
                tags: ['GPU租赁', '性价比'],
                logo: 'https://vast.ai/images/vast-logo.png'
            },
            {
                name: 'CoreWeave',
                url: 'https://coreweave.com',
                description: '专业AI云计算，H100集群',
                tags: ['GPU云', 'H100'],
                logo: 'https://coreweave.com/coreweave-ai-logo.svg'
            },
            {
                name: 'RunPod',
                url: 'https://runpod.io',
                description: 'GPU云平台，支持自定义容器',
                tags: ['GPU云', 'Serverless'],
                logo: 'https://runpod.io/img/rp-logo.svg'
            }
        ]
    },

    // ==================== 数据资源 ====================
    data: {
        title: '数据资源',
        icon: 'fa-database',
        color: '#4ECDC4',
        resources: [
            {
                name: 'Hugging Face Datasets',
                url: 'https://huggingface.co/datasets',
                description: '最大的开源数据集仓库，包含10000+数据集',
                tags: ['数据集', 'NLP'],
                logo: 'https://huggingface.co/huggingface_logo.svg'
            },
            {
                name: 'Kaggle Datasets',
                url: 'https://kaggle.com/datasets',
                description: 'Kaggle数据集平台，数据科学社区',
                tags: ['数据集', '竞赛'],
                logo: 'https://www.kaggle.com/static/images/touch-icon-ipad-180.png'
            },
            {
                name: 'Google Dataset Search',
                url: 'https://datasetsearch.research.google.com',
                description: 'Google数据集搜索引擎',
                tags: ['搜索引擎', '数据集'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/480px-Google_2015_logo.svg.png'
            },
            {
                name: 'Data.gov',
                url: 'https://data.gov',
                description: '美国政府开放数据',
                tags: ['开放数据', '政府'],
                logo: 'https://data.gov/images/favicon.ico'
            },
            {
                name: 'Common Crawl',
                url: 'https://commoncrawl.org',
                description: '网页爬虫数据，50+TB',
                tags: ['网页数据', '训练数据'],
                logo: 'https://commoncrawl.org/wp-content/uploads/2016/06/cc-logo.svg'
            },
            {
                name: 'The Pile',
                url: 'https://pile.eleuther.ai',
                description: 'EleutherAI开源训练数据集，825GB',
                tags: ['训练数据', 'LLM'],
                logo: 'https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png'
            },
            {
                name: 'C4',
                url: 'https://www.tensorflow.org/datasets/catalog/c4',
                description: 'Colossal Clean Crawled Corpus，ChatGPT训练数据来源',
                tags: ['训练数据', 'NLP'],
                logo: 'https://www.tensorflow.org/static/images/tensorflow-logo.png'
            },
            {
                name: 'WebText',
                url: 'https://openai.com/research/gpt-2-1',
                description: 'OpenAI网页文本数据集',
                tags: ['训练数据', 'LLM'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/ChatGPT_logo.svg/480px-ChatGPT_logo.svg.png'
            },
            {
                name: 'Wikipedia',
                url: 'https://dumps.wikimedia.org',
                description: '维基百科完整数据 dumps',
                tags: ['百科数据', '多语言'],
                logo: 'https://en.wikipedia.org/static/images/project-logos/enwiki.png'
            },
            {
                name: 'arXiv',
                url: 'https://arxiv.org',
                description: '学术论文预印本平台',
                tags: ['学术', '论文'],
                logo: 'https://arxiv.org/static/icons/badge.svg'
            },
            {
                name: 'PubMed',
                url: 'https://pubmed.ncbi.nlm.nih.gov',
                description: '医学文献数据库',
                tags: ['医疗', '文献'],
                logo: 'https://pubmed.ncbi.nlm.nih.gov/favicon.ico'
            },
            {
                name: 'ImageNet',
                url: 'https://image-net.org',
                description: '图像分类基准数据集，1400万图片',
                tags: ['图像', '分类'],
                logo: 'https://image-net.org/images/imagenet.svg'
            },
            {
                name: 'COCO',
                url: 'https://cocodataset.org',
                description: '大规模目标检测和图像分割数据集',
                tags: ['目标检测', '分割'],
                logo: 'https://cocodataset.org/images/coco-logo.png'
            },
            {
                name: 'LAION-5B',
                url: 'https://laion.ai/blog/laion-5b',
                description: '开源大规模图文对数据集，58亿对',
                tags: ['图文对', '多模态'],
                logo: 'https://laion.ai/images/laion-logo.svg'
            },
            {
                name: 'SQuAD',
                url: 'https://rajpurkar.github.io/SQuAD-explorer',
                description: '阅读理解数据集',
                tags: ['阅读理解', 'NLP'],
                logo: 'https://rajpurkar.github.io/favicon.ico'
            },
            {
                name: 'GLUE',
                url: 'https://gluebenchmark.com',
                description: 'NLP基准测试套件',
                tags: ['NLP', '基准'],
                logo: 'https://gluebenchmark.com/favicon.ico'
            },
            {
                name: 'SuperGLUE',
                url: 'https://super.gluebenchmark.com',
                description: 'NLP基准测试进阶版',
                tags: ['NLP', '基准'],
                logo: 'https://super.gluebenchmark.com/favicon.ico'
            },
            {
                name: 'CLUE',
                url: 'https://www.cluebenchmarks.com',
                description: '中文NLP基准测试',
                tags: ['中文NLP', '基准'],
                logo: 'https://www.cluebenchmarks.com/favicon.ico'
            },
            {
                name: 'WuDaoCorpora',
                url: 'https://data.baai.ac.cn',
                description: '悟道中文数据集，3TB',
                tags: ['中文', '大模型'],
                logo: 'https://data.baai.ac.cn/images/logo.png'
            },
            {
                name: 'CLUECorpus2020',
                url: 'https://github.com/CLUEbenchmark/CLUECorpus2020',
                description: '中文语料库，14亿词',
                tags: ['中文语料', 'NLP'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            }
        ]
    },

    // ==================== 模型仓库 ====================
    models: {
        title: '模型仓库',
        icon: 'fa-brain',
        color: '#9B59B6',
        resources: [
            {
                name: 'Hugging Face Hub',
                url: 'https://huggingface.co/models',
                description: '最大的开源模型仓库，100000+模型',
                tags: ['模型库', '开源'],
                logo: 'https://huggingface.co/huggingface_logo.svg'
            },
            {
                name: 'ModelScope',
                url: 'https://modelscope.cn',
                description: '阿里达摩院模型仓库，中文模型丰富',
                tags: ['模型库', '中文'],
                logo: 'https://img.alicdn.com/tfs/TB1gMWoX5LaK1RjtjO0CXXbmVXa-259-64.png'
            },
            {
                name: 'TensorFlow Hub',
                url: 'https://tfhub.dev',
                description: 'TensorFlow预训练模型库',
                tags: ['TensorFlow', '模型库'],
                logo: 'https://www.tensorflow.org/static/images/tensorflow-logo.png'
            },
            {
                name: 'PyTorch Hub',
                url: 'https://pytorch.org/hub',
                description: 'PyTorch预训练模型库',
                tags: ['PyTorch', '模型库'],
                logo: 'https://www.python.org/static/community_logos/python-logo-master-v3-TM.png'
            },
            {
                name: 'Model Zoo',
                url: 'https://modelzoo.co',
                description: '深度学习模型汇总',
                tags: ['模型汇总', '预训练'],
                logo: 'https://modelzoo.co/favicon.ico'
            },
            {
                name: 'OpenLLM',
                url: 'https://openllm.com',
                description: '开源大模型部署平台',
                tags: ['LLM', '部署'],
                logo: 'https://openllm.com/favicon.ico'
            },
            {
                name: 'Replicate',
                url: 'https://replicate.com',
                description: 'AI模型托管和运行平台',
                tags: ['模型托管', 'API'],
                logo: 'https://replicate.com/favicon.ico'
            },
            {
                name: 'Civitai',
                url: 'https://civitai.com',
                description: 'Stable Diffusion模型社区',
                tags: ['图像模型', '社区'],
                logo: 'https://civitai.com/favicon.ico'
            }
        ]
    },

    // ==================== 开发框架 ====================
    frameworks: {
        title: '开发框架',
        icon: 'fa-code',
        color: '#3498DB',
        resources: [
            {
                name: 'PyTorch',
                url: 'https://pytorch.org',
                description: 'Facebook开源深度学习框架',
                tags: ['深度学习', '框架'],
                logo: 'https://www.python.org/static/community_logos/python-logo-master-v3-TM.png'
            },
            {
                name: 'TensorFlow',
                url: 'https://tensorflow.org',
                description: 'Google开源机器学习平台',
                tags: ['机器学习', '框架'],
                logo: 'https://www.tensorflow.org/static/images/tensorflow-logo.png'
            },
            {
                name: 'JAX',
                url: 'https://github.com/google/jax',
                description: 'Google高性能机器学习库',
                tags: ['深度学习', '高性能'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            },
            {
                name: 'PyTorch Lightning',
                url: 'https://lightning.ai/pytorch-lightning',
                description: 'PyTorch高层封装，简化训练流程',
                tags: ['PyTorch', '训练'],
                logo: 'https://lightning.ai/images/lightning-logo.png'
            },
            {
                name: 'Hugging Face Transformers',
                url: 'https://huggingface.co/transformers',
                description: 'NLP预训练模型库，10000+模型',
                tags: ['NLP', '预训练'],
                logo: 'https://huggingface.co/huggingface_logo.svg'
            },
            {
                name: 'LangChain',
                url: 'https://python.langchain.com',
                description: 'LLM应用开发框架',
                tags: ['LLM', '应用开发'],
                logo: 'https://python.langchain.com/favicon.ico'
            },
            {
                name: 'LlamaIndex',
                url: 'https://www.llamaindex.ai',
                description: 'LLM数据连接框架',
                tags: ['LLM', 'RAG'],
                logo: 'https://www.llamaindex.ai/favicon.ico'
            },
            {
                name: 'AutoGen',
                url: 'https://microsoft.github.io/autogen',
                description: 'Microsoft多Agent AI框架',
                tags: ['Agent', '多智能体'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Microsoft_logo_%282012%29.svg/480px-Microsoft_logo_%282012%29.svg.png'
            },
            {
                name: 'Haystack',
                url: 'https://haystack.deepset.ai',
                description: '开源NLP框架，构建问答系统',
                tags: ['NLP', '问答'],
                logo: 'https://haystack.deepset.ai/images/favicon.png'
            },
            {
                name: 'DeepSpeed',
                url: 'https://www.deepspeed.ai',
                description: 'Microsoft深度学习优化库',
                tags: ['训练优化', '分布式'],
                logo: 'https://www.deepspeed.ai/images/deepspeed-logo.png'
            },
            {
                name: 'Megatron-LM',
                url: 'https://github.com/NVIDIA/Megatron-LM',
                description: 'NVIDIA大模型训练框架',
                tags: ['LLM', '训练'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Nvidia_logo.svg/480px-Nvidia_logo.svg.png'
            },
            {
                name: 'ColossalAI',
                url: 'https://www.colossalai.org',
                description: '大模型训练平台',
                tags: ['LLM', '训练'],
                logo: 'https://www.colossalai.org/images/logo.svg'
            },
            {
                name: 'vLLM',
                url: 'https://vllm.ai',
                description: 'PagedAttention推理引擎，高吞吐量',
                tags: ['推理', 'LLM'],
                logo: 'https://vllm.ai/img/vllm-logo.svg'
            },
            {
                name: 'llama.cpp',
                url: 'https://github.com/ggerganov/llama.cpp',
                description: '纯C/C++推理引擎，支持量化',
                tags: ['推理', '量化'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            },
            {
                name: 'Ollama',
                url: 'https://ollama.ai',
                description: '本地LLM运行平台',
                tags: ['本地运行', 'LLM'],
                logo: 'https://ollama.ai/public/ollama-logo.svg'
            },
            {
                name: 'Text Generation Inference',
                url: 'https://github.com/huggingface/text-generation-inference',
                description: 'Hugging Face推理服务器',
                tags: ['推理', 'HuggingFace'],
                logo: 'https://huggingface.co/huggingface_logo.svg'
            },
            {
                name: 'Ray',
                url: 'https://www.ray.io',
                description: '分布式机器学习计算框架',
                tags: ['分布式', '计算'],
                logo: 'https://ray.io/images/ray-logo.svg'
            },
            {
                name: 'Kubeflow',
                url: 'https://www.kubeflow.org',
                description: 'Kubernetes机器学习工具包',
                tags: ['MLOps', 'K8s'],
                logo: 'https://www.kubeflow.org/images/kubeflow-logo.svg'
            },
            {
                name: 'MLflow',
                url: 'https://mlflow.org',
                description: '机器学习生命周期管理',
                tags: ['MLOps', '实验管理'],
                logo: 'https://mlflow.org/docs/latest/_static/MLflow-logo-final-black.png'
            },
            {
                name: 'Weights & Biases',
                url: 'https://wandb.ai',
                description: '实验跟踪和模型可视化',
                tags: ['实验跟踪', '可视化'],
                logo: 'https://wandb.ai/images/logo-white.svg'
            }
        ]
    },

    // ==================== 向量数据库 ====================
    vectorDB: {
        title: '向量数据库',
        icon: 'fa-vector-square',
        color: '#E74C3C',
        resources: [
            {
                name: 'Pinecone',
                url: 'https://www.pinecone.io',
                description: '云原生向量数据库',
                tags: ['向量检索', '云服务'],
                logo: 'https://www.pinecone.io/hubfs/pinecone-logo.svg'
            },
            {
                name: 'Weaviate',
                url: 'https://weaviate.io',
                description: '开源向量搜索引擎',
                tags: ['向量检索', '开源'],
                logo: 'https://weaviate.io/weaviate-logo.svg'
            },
            {
                name: 'Milvus',
                url: 'https://milvus.io',
                description: '开源向量数据库，Zilliz出品',
                tags: ['向量检索', '开源'],
                logo: 'https://milvus.io/img/logo.svg'
            },
            {
                name: 'Chroma',
                url: 'https://www.trychroma.com',
                description: '轻量级向量数据库，LLM应用友好',
                tags: ['向量检索', '本地'],
                logo: 'https://www.trychroma.com/favicon.ico'
            },
            {
                name: 'Qdrant',
                url: 'https://qdrant.tech',
                description: '开源向量数据库，Rust编写',
                tags: ['向量检索', '高性能'],
                logo: 'https://qdrant.tech/images/logo.svg'
            },
            {
                name: 'FAISS',
                url: 'https://github.com/facebookresearch/faiss',
                description: 'Facebook高效相似度搜索库',
                tags: ['向量检索', '库'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            },
            {
                name: 'Annoy',
                url: 'https://github.com/spotify/annoy',
                description: 'Spotify近似最近邻搜索库',
                tags: ['向量检索', 'Spotify'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            },
            {
                name: 'Elasticsearch',
                url: 'https://www.elastic.co/elasticsearch',
                description: '全文搜索引擎，支持向量检索',
                tags: ['全文搜索', '向量'],
                logo: 'https://www.elastic.co/static/res/images/favicons/favicon.ico'
            }
        ]
    },

    // ==================== AI应用工具 ====================
    applications: {
        title: 'AI应用工具',
        icon: 'fa-rocket',
        color: '#F39C12',
        resources: [
            {
                name: 'ChatGPT',
                url: 'https://chat.openai.com',
                description: 'OpenAI对话AI，支持GPT-4',
                tags: ['对话AI', 'GPT'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/ChatGPT_logo.svg/480px-ChatGPT_logo.svg.png'
            },
            {
                name: 'Claude',
                url: 'https://claude.ai',
                description: 'Anthropic大语言模型，长上下文',
                tags: ['对话AI', 'Claude'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Claude_logo.svg/480px-Claude_logo.svg.png'
            },
            {
                name: 'Gemini',
                url: 'https://gemini.google.com',
                description: 'Google多模态AI',
                tags: ['对话AI', '多模态'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Google_Gemini_logo.svg/480px-Google_Gemini_logo.svg.png'
            },
            {
                name: '文心一言',
                url: 'https://yiyan.baidu.com',
                description: '百度ERNIE Bot，中文大模型',
                tags: ['对话AI', '中文'],
                logo: 'https://passport.baidu.com/static/passpc-account/img/logo.png'
            },
            {
                name: '通义千问',
                url: 'https://tongyi.aliyun.com',
                description: '阿里大语言模型',
                tags: ['对话AI', '中文'],
                logo: 'https://img.alicdn.com/tfs/TB1gMWoX5LaK1RjtjO0CXXbmVXa-259-64.png'
            },
            {
                name: 'Kimi',
                url: 'https://kimi.moonshot.cn',
                description: 'Moonshot AI，支持长文本',
                tags: ['对话AI', '长文本'],
                logo: 'https://kimi.moonshot.cn/static/logo.png'
            },
            {
                name: '豆包',
                url: 'https://www.doubao.com',
                description: '字节跳动AI助手',
                tags: ['对话AI', '字节'],
                logo: 'https://lf-web-assets.douyin.com/obj/douyin-web/ies-logo/logo_spark.png'
            },
            {
                name: 'Midjourney',
                url: 'https://www.midjourney.com',
                description: 'AI图像生成工具',
                tags: ['图像生成', '艺术'],
                logo: 'https://www.midjourney.com/apple-touch-icon.png'
            },
            {
                name: 'DALL-E',
                url: 'https://openai.com/dall-e-3',
                description: 'OpenAI图像生成',
                tags: ['图像生成', 'OpenAI'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/ChatGPT_logo.svg/480px-ChatGPT_logo.svg.png'
            },
            {
                name: 'Stable Diffusion',
                url: 'https://stability.ai/stable-diffusion',
                description: '开源图像生成模型',
                tags: ['图像生成', '开源'],
                logo: 'https://www.stability.ai/hubfs/logos/Stable%20Diffusion%20Logos/StableDiffusion Logos/STABLEDIFFUSION-LOGO-WHITE.png'
            },
            {
                name: 'Runway',
                url: 'https://runwayml.com',
                description: 'AI视频生成和编辑',
                tags: ['视频生成', '编辑'],
                logo: 'https://runwayml.com/img/logo.png'
            },
            {
                name: 'Sora',
                url: 'https://openai.com/sora',
                description: 'OpenAI文本转视频',
                tags: ['视频生成', 'OpenAI'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/ChatGPT_logo.svg/480px-ChatGPT_logo.svg.png'
            },
            {
                name: 'Pika',
                url: 'https://pika.art',
                description: 'AI视频生成平台',
                tags: ['视频生成', '创业公司'],
                logo: 'https://pika.art/logo.png'
            },
            {
                name: 'Suno',
                url: 'https://suno.ai',
                description: 'AI音乐生成',
                tags: ['音乐生成', '创作'],
                logo: 'https://suno.ai/logo.png'
            },
            {
                name: 'ElevenLabs',
                url: 'https://elevenlabs.io',
                description: 'AI语音合成',
                tags: ['语音合成', 'TTS'],
                logo: 'https://elevenlabs.io/images/favicon.svg'
            },
            {
                name: 'Whisper',
                url: 'https://github.com/openai/whisper',
                description: 'OpenAI语音识别',
                tags: ['语音识别', 'ASR'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/ChatGPT_logo.svg/480px-ChatGPT_logo.svg.png'
            },
            {
                name: 'Cursor',
                url: 'https://cursor.sh',
                description: 'AI代码编辑器',
                tags: ['编程', 'IDE'],
                logo: 'https://cursor.sh/icon.png'
            },
            {
                name: 'GitHub Copilot',
                url: 'https://github.com/features/copilot',
                description: 'GitHub AI编程助手',
                tags: ['编程', 'GitHub'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            },
            {
                name: 'Notion AI',
                url: 'https://notion.so/ai',
                description: 'Notion AI写作助手',
                tags: ['写作', '效率'],
                logo: 'https://www.notion.so/images/favicon.ico'
            },
            {
                name: 'Jasper',
                url: 'https://www.jasper.ai',
                description: 'AI内容创作平台',
                tags: ['写作', '营销'],
                logo: 'https://www.jasper.ai/icons/icon-512x512.png'
            }
        ]
    },

    // ==================== 学习资源 ====================
    learning: {
        title: '学习资源',
        icon: 'fa-graduation-cap',
        color: '#1ABC9C',
        resources: [
            {
                name: 'fast.ai',
                url: 'https://fast.ai',
                description: '深度学习实战课程，免费',
                tags: ['课程', '深度学习'],
                logo: 'https://www.fast.ai/images/logo.png'
            },
            {
                name: 'DeepLearning.AI',
                url: 'https://www.deeplearning.ai',
                description: '吴恩达机器学习课程',
                tags: ['课程', '吴恩达'],
                logo: 'https://d20irdk21b0mcp.cloudfront.net/wp-content/uploads/2021/09/DeepLearningAI-Logo.png'
            },
            {
                name: 'Coursera',
                url: 'https://www.coursera.org/browse/data-science',
                description: '机器学习在线课程平台',
                tags: ['课程', 'MOOC'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Coursera-logo_Updated.svg/480px-Coursera-logo_Updated.svg.png'
            },
            {
                name: 'edX',
                url: 'https://www.edx.org/learn/artificial-intelligence',
                description: 'MIT、Harvard在线课程',
                tags: ['课程', 'MOOC'],
                logo: 'https://www.edx.org/images/logo.png'
            },
            {
                name: 'Udacity',
                url: 'https://www.udacity.com/school/ai',
                description: 'AI纳米学位课程',
                tags: ['课程', '纳米学位'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Udacity_logo.svg/480px-Udacity_logo.svg.png'
            },
            {
                name: 'Kaggle Learn',
                url: 'https://www.kaggle.com/learn',
                description: 'Kaggle免费微课程',
                tags: ['课程', '数据科学'],
                logo: 'https://www.kaggle.com/static/images/touch-icon-ipad-180.png'
            },
            {
                name: 'Hugging Face Course',
                url: 'https://huggingface.co/course/chapter1',
                description: 'Hugging Face官方课程',
                tags: ['NLP', '实战'],
                logo: 'https://huggingface.co/huggingface_logo.svg'
            },
            {
                name: 'Dive into Deep Learning',
                url: 'https://d2l.ai',
                description: '交互式深度学习教材，中文版',
                tags: ['教材', '中文'],
                logo: 'https://d2l.ai/_static/d2l-logo.png'
            },
            {
                name: 'CS224N',
                url: 'https://web.stanford.edu/class/cs224n',
                description: '斯坦福NLP深度学习课程',
                tags: ['NLP', '斯坦福'],
                logo: 'https://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.png'
            },
            {
                name: 'CS231N',
                url: 'https://cs231n.github.io',
                description: '斯坦福计算机视觉课程',
                tags: ['计算机视觉', '斯坦福'],
                logo: 'https://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.png'
            },
            {
                name: 'Full Stack Deep Learning',
                url: 'https://fullstackdeeplearning.com',
                description: '全栈深度学习课程',
                tags: ['全栈', 'MLOps'],
                logo: 'https://fullstackdeeplearning.com/static/images/logo.png'
            },
            {
                name: 'Made with ML',
                url: 'https://madewithml.com',
                description: '机器学习实战教程',
                tags: ['实战', '教程'],
                logo: 'https://madewithml.com/static/images/logo.png'
            },
            {
                name: 'Papers with Code',
                url: 'https://paperswithcode.com',
                description: '论文+代码对照学习',
                tags: ['论文', '代码'],
                logo: 'https://paperswithcode.com/static/img/logo.png'
            },
            {
                name: 'Distill',
                url: 'https://distill.pub',
                description: '机器学习可视化博客',
                tags: ['可视化', '博客'],
                logo: 'https://distill.pub/logo.png'
            },
            {
                name: 'Lil\'Log',
                url: 'https://lilianweng.github.io',
                description: 'Lilian Weng机器学习博客',
                tags: ['博客', '深度学习'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            }
        ]
    },

    // ==================== 研究论文 ====================
    papers: {
        title: '研究论文',
        icon: 'fa-file-alt',
        color: '#34495E',
        resources: [
            {
                name: 'arXiv',
                url: 'https://arxiv.org',
                description: '学术论文预印本，AI/ML分类',
                tags: ['论文', '预印本'],
                logo: 'https://arxiv.org/static/icons/badge.svg'
            },
            {
                name: 'Semantic Scholar',
                url: 'https://semanticscholar.org',
                description: 'AI学术论文搜索引擎',
                tags: ['搜索引擎', '论文'],
                logo: 'https://www.semanticscholar.org/images/favicon.ico'
            },
            {
                name: 'Connected Papers',
                url: 'https://www.connectedpapers.com',
                description: '论文关系图谱',
                tags: ['可视化', '论文'],
                logo: 'https://www.connectedpapers.com/favicon.ico'
            },
            {
                name: 'Paper Digest',
                url: 'https://paper-digest.com',
                description: '论文摘要汇总',
                tags: ['论文', '摘要'],
                logo: 'https://paper-digest.com/favicon.ico'
            },
            {
                name: 'Google Scholar',
                url: 'https://scholar.google.com',
                description: 'Google学术搜索',
                tags: ['搜索', '学术'],
                logo: 'https://scholar.google.com/favicon.ico'
            },
            {
                name: 'DBLP',
                url: 'https://dblp.org',
                description: '计算机论文数据库',
                tags: ['数据库', '论文'],
                logo: 'https://dblp.org/img/dblp-icon.png'
            },
            {
                name: 'OpenReview',
                url: 'https://openreview.net',
                description: '开放同行评审平台',
                tags: ['同行评审', '会议'],
                logo: 'https://openreview.net/images/openreview_logo.png'
            },
            {
                name: 'Paper with Code',
                url: 'https://paperswithcode.com',
                description: '论文代码对照',
                tags: ['代码', '论文'],
                logo: 'https://paperswithcode.com/static/img/logo.png'
            }
        ]
    },

    // ==================== 社区论坛 ====================
    community: {
        title: '社区论坛',
        icon: 'fa-users',
        color: '#E91E63',
        resources: [
            {
                name: 'Reddit r/MachineLearning',
                url: 'https://reddit.com/r/MachineLearning',
                description: '机器学习Reddit社区',
                tags: ['社区', 'Reddit'],
                logo: 'https://www.reddit.com/favicon.ico'
            },
            {
                name: 'Reddit r/LocalLLaMA',
                url: 'https://reddit.com/r/LocalLLaMA',
                description: '本地大模型社区',
                tags: ['LLM', '社区'],
                logo: 'https://www.reddit.com/favicon.ico'
            },
            {
                name: 'Hugging Face Forum',
                url: 'https://discuss.huggingface.co',
                description: 'Hugging Face官方论坛',
                tags: ['论坛', 'NLP'],
                logo: 'https://huggingface.co/huggingface_logo.svg'
            },
            {
                name: 'AI Reddit',
                url: 'https://reddit.com/r/artificial',
                description: 'AI综合讨论区',
                tags: ['社区', 'Reddit'],
                logo: 'https://www.reddit.com/favicon.ico'
            },
            {
                name: '知乎AI话题',
                url: 'https://www.zhihu.com/topic/19551275',
                description: '知乎AI话题讨论',
                tags: ['中文', '社区'],
                logo: 'https://static.zhihu.com/heifetz/favicon.ico'
            },
            {
                name: 'Stack Overflow',
                url: 'https://stackoverflow.com/questions/tagged/machine-learning',
                description: '技术问答平台',
                tags: ['问答', '开发者'],
                logo: 'https://cdn.sstatic.net/Sites/stackoverflow/Img/apple-touch-icon.png'
            },
            {
                name: 'Kaggle Discussions',
                url: 'https://kaggle.com/discussion',
                description: 'Kaggle数据科学社区',
                tags: ['数据科学', '竞赛'],
                logo: 'https://www.kaggle.com/static/images/touch-icon-ipad-180.png'
            },
            {
                name: 'Twitter/X AI列表',
                url: 'https://twitter.com/i/lists/1081469058854400001',
                description: 'AI研究员和公司列表',
                tags: ['社交', '资讯'],
                logo: 'https://abs.twimg.com/icons/apple-touch-icon-192x192.png'
            },
            {
                name: 'Discord AI社区',
                url: 'https://discord.gg/artificial-intelligence',
                description: 'Discord AI兴趣社区',
                tags: ['社区', '实时'],
                logo: 'https://discord.com/assets/favicon.ico'
            },
            {
                name: '微信AI社群',
                url: 'https://mp.weixin.qq.com',
                description: '国内AI从业者社群',
                tags: ['中文', '社群'],
                logo: 'https://res.wx.qq.com/a/wx_fed/assets/res/NTI4MWl5.ico'
            }
        ]
    },

    // ==================== AI资讯 ====================
    news: {
        title: 'AI资讯',
        icon: 'fa-newspaper',
        color: '#00BCD4',
        resources: [
            {
                name: 'AI Weekly',
                url: 'https://www.ainewsletter.co',
                description: '每周AI新闻汇总',
                tags: ['资讯', '周刊'],
                logo: 'https://www.ainewsletter.co/favicon.ico'
            },
            {
                name: 'The Batch',
                url: 'https://www.deeplearning.ai/the-batch',
                description: 'Andrew Ng AI周报',
                tags: ['资讯', '周报'],
                logo: 'https://d20irdk21b0mcp.cloudfront.net/wp-content/uploads/2021/09/DeepLearningAI-Logo.png'
            },
            {
                name: 'Import AI',
                url: 'https://importai.substack.com',
                description: 'Jack Clark AINewsletter',
                tags: ['资讯', 'Newsletter'],
                logo: 'https://importai.substack.com/favicon.ico'
            },
            {
                name: 'The Rundown',
                url: 'https://www.therundown.ai',
                description: 'AI每日快讯',
                tags: ['资讯', '日报'],
                logo: 'https://www.therundown.ai/favicon.ico'
            },
            {
                name: 'Ben\'s Bites',
                url: 'https://bensbites.beehiiv.com',
                description: 'AI产品快讯',
                tags: ['资讯', '产品'],
                logo: 'https://bensbites.beehiiv.com/favicon.ico'
            },
            {
                name: 'MarkTechPost',
                url: 'https://www.marktechpost.com',
                description: 'AI技术新闻',
                tags: ['资讯', '技术'],
                logo: 'https://www.marktechpost.com/favicon.ico'
            },
            {
                name: 'VentureBeat AI',
                url: 'https://venturebeat.com/category/ai',
                description: 'AI行业新闻',
                tags: ['资讯', '行业'],
                logo: 'https://venturebeat.com/favicon.ico'
            },
            {
                name: 'TechCrunch AI',
                url: 'https://techcrunch.com/category/artificial-intelligence',
                description: 'AI创业公司新闻',
                tags: ['资讯', '创业'],
                logo: 'https://techcrunch.com/favicon.ico'
            },
            {
                name: 'MIT Technology Review',
                url: 'https://www.technologyreview.com/topic/artificial-intelligence',
                description: 'MIT科技评论AI板块',
                tags: ['资讯', '学术'],
                logo: 'https://www.technologyreview.com/favicon.ico'
            },
            {
                name: '36氪AI',
                url: 'https://36kr.com/information/AI',
                description: '36氪AI资讯',
                tags: ['中文', '资讯'],
                logo: 'https://www.36kr.com/favicon.ico'
            },
            {
                name: '机器之心',
                url: 'https://jiqizhixin.com',
                description: '人工智能垂直媒体',
                tags: ['中文', '媒体'],
                logo: 'https://jiqizhixin.com/favicon.ico'
            },
            {
                name: '量子位',
                url: 'https://qbitai.com',
                description: 'AI科技媒体',
                tags: ['中文', '媒体'],
                logo: 'https://qbitai.com/favicon.ico'
            }
        ]
    },

    // ==================== AI公司 ====================
    companies: {
        title: 'AI公司',
        icon: 'fa-building',
        color: '#673AB7',
        resources: [
            {
                name: 'OpenAI',
                url: 'https://openai.com',
                description: 'ChatGPT、DALL-E开发者',
                tags: ['LLM', '美国'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/ChatGPT_logo.svg/480px-ChatGPT_logo.svg.png'
            },
            {
                name: 'Anthropic',
                url: 'https://anthropic.com',
                description: 'Claude开发者，专注AI安全',
                tags: ['LLM', '美国'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Claude_logo.svg/480px-Claude_logo.svg.png'
            },
            {
                name: 'Google DeepMind',
                url: 'https://deepmind.google',
                description: 'AlphaGo、Gemini开发者',
                tags: ['研究', 'Alphabet'],
                logo: 'https://storage.googleapis.com/deepmind-media/Google%20DeepMind/Google%20DeepMind.png'
            },
            {
                name: 'Meta AI',
                url: 'https://ai.meta.com',
                description: 'LLaMA开源，PyTorch',
                tags: ['开源', '美国'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Meta_Platforms_Inc._logo.svg/480px-Meta_Platforms_Inc._logo.svg.png'
            },
            {
                name: 'Microsoft AI',
                url: 'https://www.microsoft.com/ai',
                description: 'Copilot、Azure AI',
                tags: ['企业', '美国'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Microsoft_logo_%282012%29.svg/480px-Microsoft_logo_%282012%29.svg.png'
            },
            {
                name: 'Mistral AI',
                url: 'https://mistral.ai',
                description: '开源LLM，Mistral 7B',
                tags: ['LLM', '欧洲'],
                logo: 'https://mistral.ai/images/logo.svg'
            },
            {
                name: 'Stability AI',
                url: 'https://stability.ai',
                description: 'Stable Diffusion',
                tags: ['开源', '图像'],
                logo: 'https://www.stability.ai/hubfs/logos/Stable%20Diffusion%20Logos/StableDiffusion%20Logos/STABLEDIFFUSION-LOGO-WHITE.png'
            },
            {
                name: 'Cohere',
                url: 'https://cohere.com',
                description: '企业LLM平台',
                tags: ['企业', 'LLM'],
                logo: 'https://cohere.com/logo.svg'
            },
            {
                name: 'AI21 Labs',
                url: 'https://www.ai21.com',
                description: 'Jurassic系列模型',
                tags: ['LLM', '以色列'],
                logo: 'https://www.ai21.com/logo.svg'
            },
            {
                name: 'Scale AI',
                url: 'https://scale.com',
                description: 'AI训练数据平台',
                tags: ['数据', '美国'],
                logo: 'https://scale.com/static/img/logo.svg'
            },
            {
                name: 'Hugging Face',
                url: 'https://huggingface.co',
                description: '开源模型平台',
                tags: ['开源', '社区'],
                logo: 'https://huggingface.co/huggingface_logo.svg'
            },
            {
                name: '百度',
                url: 'https://ai.baidu.com',
                description: '文心一言、ERNIE',
                tags: ['中文', 'LLM'],
                logo: 'https://passport.baidu.com/static/passpc-account/img/logo.png'
            },
            {
                name: '阿里巴巴',
                url: 'https://modelscope.cn',
                description: '通义千问、ModelScope',
                tags: ['中文', 'LLM'],
                logo: 'https://img.alicdn.com/tfs/TB1gMWoX5LaK1RjtjO0CXXbmVXa-259-64.png'
            },
            {
                name: '字节跳动',
                url: 'https://www.volcengine.com',
                description: '豆包、云雀大模型',
                tags: ['中文', 'LLM'],
                logo: 'https://lf-web-assets.douyin.com/obj/douyin-web/ies-logo/logo_spark.png'
            },
            {
                name: '商汤科技',
                url: 'https://www.sensetime.com',
                description: '计算机视觉，CV大模型',
                tags: ['CV', '中国'],
                logo: 'https://www.sensetime.com/images/logo.png'
            },
            {
                name: '旷视科技',
                url: 'https://www.megvii.com',
                description: 'Face++、CV技术',
                tags: ['CV', '中国'],
                logo: 'https://www.megvii.com/images/logo.png'
            },
            {
                name: '寒武纪',
                url: 'https://www.cambricon.com',
                description: 'AI芯片，MLU系列',
                tags: ['芯片', '中国'],
                logo: 'https://www.cambricon.com/images/logo.png'
            },
            {
                name: '华为',
                url: 'https://www.huaweicloud.com/product/modelarts',
                description: '昇腾芯片，ModelArts',
                tags: ['芯片', '平台'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Huawei_Logo.svg/480px-Huawei_Logo.svg.png'
            }
        ]
    },

    // ==================== 开源项目 ====================
    openSource: {
        title: '开源项目',
        icon: 'fa-code-branch',
        color: '#4CAF50',
        resources: [
            {
                name: 'PyTorch',
                url: 'https://github.com/pytorch/pytorch',
                description: '深度学习框架，Star 80k+',
                tags: ['框架', '深度学习'],
                logo: 'https://www.python.org/static/community_logos/python-logo-master-v3-TM.png'
            },
            {
                name: 'TensorFlow',
                url: 'https://github.com/tensorflow/tensorflow',
                description: '机器学习平台，Star 180k+',
                tags: ['框架', '机器学习'],
                logo: 'https://www.tensorflow.org/static/images/tensorflow-logo.png'
            },
            {
                name: 'Hugging Face Transformers',
                url: 'https://github.com/huggingface/transformers',
                description: 'NLP预训练模型库，Star 60k+',
                tags: ['NLP', '预训练'],
                logo: 'https://huggingface.co/huggingface_logo.svg'
            },
            {
                name: 'LangChain',
                url: 'https://github.com/langchain-ai/langchain',
                description: 'LLM应用开发框架，Star 80k+',
                tags: ['LLM', '应用'],
                logo: 'https://python.langchain.com/favicon.ico'
            },
            {
                name: 'Stable Diffusion',
                url: 'https://github.com/CompVis/stable-diffusion',
                description: '图像生成模型，Star 80k+',
                tags: ['图像', '生成'],
                logo: 'https://www.stability.ai/hubfs/logos/Stable%20Diffusion%20Logos/StableDiffusion%20Logos/STABLEDIFFUSION-LOGO-WHITE.png'
            },
            {
                name: 'llama.cpp',
                url: 'https://github.com/ggerganov/llama.cpp',
                description: '纯C/C++ LLM推理，Star 60k+',
                tags: ['推理', '量化'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            },
            {
                name: 'vLLM',
                url: 'https://github.com/vllm-project/vllm',
                description: '高效LLM推理引擎，Star 25k+',
                tags: ['推理', 'LLM'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            },
            {
                name: 'DeepSpeed',
                url: 'https://github.com/microsoft/DeepSpeed',
                description: '深度学习优化库，Star 30k+',
                tags: ['训练', '优化'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            },
            {
                name: 'LLaMA',
                url: 'https://github.com/facebookresearch/llama',
                description: 'Meta开源LLaMA模型',
                tags: ['LLM', '开源'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            },
            {
                name: 'Ollama',
                url: 'https://github.com/ollama/ollama',
                description: '本地LLM运行平台，Star 80k+',
                tags: ['本地', '运行'],
                logo: 'https://ollama.ai/public/ollama-logo.svg'
            },
            {
                name: 'AutoGPT',
                url: 'https://github.com/Significant-Gravitas/AutoGPT',
                description: '自主AI Agent实验项目',
                tags: ['Agent', '实验'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            },
            {
                name: 'Semantic Kernel',
                url: 'https://github.com/microsoft/semantic-kernel',
                description: 'Microsoft LLM编排框架',
                tags: ['LLM', '编排'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            }
        ]
    },

    // ==================== AI Agent平台 ====================
    agentPlatforms: {
        title: 'AI Agent平台',
        icon: 'fa-robot',
        color: '#FF5722',
        resources: [
            {
                name: 'AutoGen',
                url: 'https://microsoft.github.io/autogen',
                description: 'Microsoft多Agent框架',
                tags: ['Agent', '多智能体'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Microsoft_logo_%282012%29.svg/480px-Microsoft_logo_%282012%29.svg.png'
            },
            {
                name: 'CrewAI',
                url: 'https://www.crewai.com',
                description: '多Agent协作框架',
                tags: ['Agent', '协作'],
                logo: 'https://www.crewai.com/favicon.ico'
            },
            {
                name: 'LangGraph',
                url: 'https://python.langchain.com/docs/langgraph',
                description: 'LangChain状态机框架',
                tags: ['Agent', '工作流'],
                logo: 'https://python.langchain.com/favicon.ico'
            },
            {
                name: 'AutoGPT',
                url: 'https://agpt.co',
                description: '自主任务执行Agent',
                tags: ['Agent', '自主'],
                logo: 'https://agpt.co/favicon.ico'
            },
            {
                name: 'BabyAGI',
                url: 'https://github.com/yoheinakajima/babyagi',
                description: '简单Agent任务管理',
                tags: ['Agent', '实验'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            },
            {
                name: 'MetaGPT',
                url: 'https://github.com/geekan/MetaGPT',
                description: '多Agent软件公司模拟',
                tags: ['Agent', '模拟'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            },
            {
                name: 'ChatDev',
                url: 'https://github.com/OpenBMB/ChatDev',
                description: '虚拟软件公司Agent',
                tags: ['Agent', '软件'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            },
            {
                name: 'AgentGPT',
                url: 'https://agentgpt.reworkd.ai',
                description: '浏览器Agent平台',
                tags: ['Agent', 'Web'],
                logo: 'https://agentgpt.reworkd.ai/favicon.ico'
            },
            {
                name: 'SuperAGI',
                url: 'https://superagi.com',
                description: '开源Agent框架',
                tags: ['Agent', '开源'],
                logo: 'https://superagi.com/favicon.ico'
            },
            {
                name: 'shortest',
                url: 'https://shortest.ai',
                description: 'Browser-use Agent',
                tags: ['Agent', '浏览器'],
                logo: 'https://shortest.ai/favicon.ico'
            }
        ]
    },

    // ==================== API聚合 ====================
    apiPlatforms: {
        title: 'API聚合平台',
        icon: 'fa-plug',
        color: '#795548',
        resources: [
            {
                name: 'OpenRouter',
                url: 'https://openrouter.ai',
                description: '聚合多个LLM API',
                tags: ['API', '聚合'],
                logo: 'https://openrouter.ai/openrouter-logo.png'
            },
            {
                name: 'Together AI',
                url: 'https://together.ai',
                description: '开源模型API平台',
                tags: ['API', '开源'],
                logo: 'https://together.ai/images/logo.png'
            },
            {
                name: 'Anyscale',
                url: 'https://www.anyscale.com',
                description: 'Ray托管平台',
                tags: ['API', '分布式'],
                logo: 'https://www.anyscale.com/static/anyscale-logo.svg'
            },
            {
                name: 'Replicate',
                url: 'https://replicate.com',
                description: '模型API托管',
                tags: ['API', '托管'],
                logo: 'https://replicate.com/favicon.ico'
            },
            {
                name: 'Mancer',
                url: 'https://mancer.ai',
                description: '成本优化LLM API',
                tags: ['API', '优化'],
                logo: 'https://mancer.ai/favicon.ico'
            },
            {
                name: 'Portkey',
                url: 'https://portkey.ai',
                description: 'LLM网关和监控',
                tags: ['网关', '监控'],
                logo: 'https://portkey.ai/logo.svg'
            },
            {
                name: 'Apache APISIX',
                url: 'https://apisix.apache.org',
                description: '云原生API网关',
                tags: ['网关', 'K8s'],
                logo: 'https://apisix.apache.org/images/logo.png'
            },
            {
                name: 'Kong',
                url: 'https://konghq.com',
                description: 'API管理平台',
                tags: ['API', '管理'],
                logo: 'https://konghq.com/wp-content/uploads/2018/04/kong-logo-1.png'
            }
        ]
    },

    // ==================== 提示词工程 ====================
    promptEngineering: {
        title: '提示词工程',
        icon: 'fa-keyboard',
        color: '#607D8B',
        resources: [
            {
                name: 'Prompt Engineering Guide',
                url: 'https://www.promptingguide.ai',
                description: '提示词工程指南',
                tags: ['指南', '教程'],
                logo: 'https://www.promptingguide.ai/favicon.ico'
            },
            {
                name: 'Learn Prompting',
                url: 'https://learnprompting.org',
                description: '免费提示词课程',
                tags: ['课程', '学习'],
                logo: 'https://learnprompting.org/static/img/logo.png'
            },
            {
                name: 'PromptBase',
                url: 'https://promptbase.com',
                description: '提示词交易市场',
                tags: ['市场', '模板'],
                logo: 'https://promptbase.com/favicon.ico'
            },
            {
                name: 'FlowGPT',
                url: 'https://flowgpt.com',
                description: '提示词社区',
                tags: ['社区', '模板'],
                logo: 'https://flowgpt.com/favicon.ico'
            },
            {
                name: 'Awesome ChatGPT Prompts',
                url: 'https://github.com/f/awesome-chatgpt-prompts',
                description: 'ChatGPT提示词集',
                tags: ['ChatGPT', '模板'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            },
            {
                name: 'Prompt Engineering',
                url: 'https://platform.openai.com/docs/guides/prompt-engineering',
                description: 'OpenAI官方指南',
                tags: ['官方', '指南'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/ChatGPT_logo.svg/480px-ChatGPT_logo.svg.png'
            },
            {
                name: 'Dallery Gallery',
                url: 'https://www.dallery.gallery',
                description: 'Midjourney提示词',
                tags: ['Midjourney', '模板'],
                logo: 'https://www.midjourney.com/apple-touch-icon.png'
            },
            {
                name: 'Snack Prompt',
                url: 'https://snackprompt.com',
                description: '提示词发现平台',
                tags: ['社区', '发现'],
                logo: 'https://snackprompt.com/favicon.ico'
            }
        ]
    },

    // ==================== 基准测试 ====================
    benchmarks: {
        title: '基准测试',
        icon: 'fa-chart-bar',
        color: '#9C27B0',
        resources: [
            {
                name: 'Open LLM Leaderboard',
                url: 'https://huggingface.co/spaces/HuggingFaceH4/open_llm_leaderboard',
                description: '开源LLM排行榜',
                tags: ['LLM', '排行'],
                logo: 'https://huggingface.co/huggingface_logo.svg'
            },
            {
                name: 'LMSYS Chatbot Arena',
                url: 'https://chat.lmsys.org',
                description: '大模型匿名对战',
                tags: ['LLM', '对战'],
                logo: 'https://chat.lmsys.org/static/img/lmsys-logo.svg'
            },
            {
                name: 'Stanford HELM',
                url: 'https://crfm.stanford.edu/helm',
                description: '语言模型全面评估',
                tags: ['评估', '全面'],
                logo: 'https://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.png'
            },
            {
                name: 'Artificial Analysis',
                url: 'https://artificialanalysis.ai',
                description: 'LLM性能分析',
                tags: ['分析', '性能'],
                logo: 'https://artificialanalysis.ai/static/logo.svg'
            },
            {
                name: 'LLM Leaderboard',
                url: 'https://llm-leaderboard.streamlit.app',
                description: '综合LLM排行榜',
                tags: ['LLM', '排行'],
                logo: 'https://streamlit.io/images/brand/streamlit-logo-primary-colormed.png'
            },
            {
                name: 'AlpacaEval',
                url: 'https://tatsu-lab.github.io/alpaca_eval',
                description: '指令跟随评估',
                tags: ['评估', '指令'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            },
            {
                name: 'MT-Bench',
                url: 'https://github.com/lm-sys/FastChat',
                description: '多轮对话评估',
                tags: ['评估', '对话'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            },
            {
                name: 'MMLU',
                url: 'https://paperswithcode.com/sota/multi-task-language-understanding-on-mmlu',
                description: '大规模多任务语言理解',
                tags: ['评估', '知识'],
                logo: 'https://paperswithcode.com/static/img/logo.png'
            }
        ]
    }
};

// 获取所有分类
function getAllCategories() {
    return Object.keys(window.aiResourcesDatabase);
}

// 获取分类下的所有资源数量
function getCategoryResourceCount(category) {
    const data = window.aiResourcesDatabase[category];
    return data ? data.resources.length : 0;
}

// 获取所有资源的总数量
function getTotalResourceCount() {
    return Object.values(window.aiResourcesDatabase).reduce((sum, cat) => sum + cat.resources.length, 0);
}
