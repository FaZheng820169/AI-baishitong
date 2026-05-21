/**
 * AI百事通 - AI资源导航数据库
 * 覆盖AI全产业链：从算力硬件到应用层的完整生态
 * 最后更新：2026-05-20
 */

window.aiResourcesDatabase = {
    // ==================== AI芯片与硬件 ====================
    hardware: {
        title: 'AI芯片与硬件',
        icon: 'fa-microchip',
        color: '#FF6B6B',
        resources: [
            {
                name: 'NVIDIA',
                url: 'https://www.nvidia.com',
                description: 'GPU芯片领导者，A100/H100/H200系列',
                tags: ['GPU', '训练'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Nvidia_logo.svg/480px-Nvidia_logo.svg.png'
            },
            {
                name: 'AMD',
                url: 'https://www.amd.com',
                description: 'Instinct系列AI加速卡',
                tags: ['GPU', '加速'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/AMD_logo.svg/480px-AMD_logo.svg.png'
            },
            {
                name: 'Intel',
                url: 'https://www.intel.com/content/www/us/en/developer/tools/oneapi/ai-analytics-toolkit.html',
                description: 'Xeon CPU与NPU芯片',
                tags: ['CPU', 'NPU'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Intel_logo.svg/480px-Intel_logo.svg.png'
            },
            {
                name: '华为昇腾',
                url: 'https://www.huaweicloud.com/product/ascend',
                description: 'Ascend 910/310 AI芯片',
                tags: ['国产', '训练'],
                logo: 'https://www.huaweicloud.com/favicon.ico'
            },
            {
                name: '寒武纪',
                url: 'https://www.cambricon.com',
                description: 'MLU系列AI芯片',
                tags: ['国产', '推理'],
                logo: 'https://www.cambricon.com/images/logo.png'
            },
            {
                name: '海光',
                url: 'https://www.hygon.cn',
                description: 'DCU AI加速芯片',
                tags: ['国产', '加速'],
                logo: 'https://www.hygon.cn/favicon.ico'
            },
            {
                name: 'Graphcore',
                url: 'https://www.graphcore.ai',
                description: 'IPU智能处理单元',
                tags: ['IPU', '创新'],
                logo: 'https://www.graphcore.ai/favicon.ico'
            },
            {
                name: 'Groq',
                url: 'https://groq.com',
                description: 'LPU语言处理单元',
                tags: ['LPU', '推理'],
                logo: 'https://groq.com/favicon.ico'
            },
            {
                name: 'Tenstorrent',
                url: 'https://www.tenstorrent.com',
                description: 'AI芯片新贵，RISC-V架构',
                tags: ['AI芯片', 'RISC-V'],
                logo: 'https://www.tenstorrent.com/favicon.ico'
            },
            {
                name: '特斯拉Dojo',
                url: 'https://www.tesla.com/ai',
                description: '特斯拉自研超级计算机',
                tags: ['自研', '训练'],
                logo: 'https://www.tesla.com/favicon.ico'
            }
        ]
    },

    // ==================== 算力平台 ====================
    computing: {
        title: '算力平台',
        icon: 'fa-server',
        color: '#4ECDC4',
        resources: [
            {
                name: 'NVIDIA NGC',
                url: 'https://ngc.nvidia.com',
                description: 'NVIDIA官方GPU云平台',
                tags: ['GPU云', '深度学习'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Nvidia_logo.svg/480px-Nvidia_logo.svg.png'
            },
            {
                name: 'AWS EC2',
                url: 'https://aws.amazon.com/ec2',
                description: '亚马逊云GPU实例',
                tags: ['云计算', 'GPU实例'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/640px-Amazon_Web_Services_Logo.svg.png'
            },
            {
                name: 'Google Cloud TPU',
                url: 'https://cloud.google.com/tpu',
                description: 'Google TPU云服务',
                tags: ['TPU', '云计算'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/480px-Google_2015_logo.svg.png'
            },
            {
                name: 'Azure AI',
                url: 'https://azure.microsoft.com/virtual-machines/n-series',
                description: '微软Azure GPU虚拟机',
                tags: ['GPU云', '云计算'],
                logo: 'https://azure.microsoft.com/favicon.ico'
            },
            {
                name: '阿里云PAI',
                url: 'https://www.aliyun.com/product/pai',
                description: '阿里云机器学习平台',
                tags: ['机器学习', 'GPU云'],
                logo: 'https://img.alicdn.com/tfs/TB1gMWoX5LaK1RjtjO0CXXbmVXa-259-64.png'
            },
            {
                name: '华为云ModelArts',
                url: 'https://www.huaweicloud.com/product/modelarts',
                description: '华为云AI开发平台',
                tags: ['AI平台', '国产'],
                logo: 'https://www.huaweicloud.com/favicon.ico'
            },
            {
                name: '腾讯云TI',
                url: 'https://cloud.tencent.com/product/ti',
                description: '腾讯云TI平台',
                tags: ['AI平台', 'GPU云'],
                logo: 'https://cloud.tencent.com/qcloud/tencentcloudPortal-fe/src/images/logo.png'
            },
            {
                name: 'Lambda Labs',
                url: 'https://lambdalabs.com',
                description: '专业深度学习GPU云',
                tags: ['GPU云', '深度学习'],
                logo: 'https://lambdalabs.com/images/lambda-logo.svg'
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
        color: '#45B7D1',
        resources: [
            {
                name: 'Hugging Face Datasets',
                url: 'https://huggingface.co/datasets',
                description: '最大的开源数据集仓库，10000+数据集',
                tags: ['数据集', 'NLP'],
                logo: 'https://huggingface.co/huggingface_logo.svg'
            },
            {
                name: 'Kaggle Datasets',
                url: 'https://kaggle.com/datasets',
                description: 'Kaggle数据集平台',
                tags: ['数据集', '竞赛'],
                logo: 'https://www.kaggle.com/static/images/touch-icon-ipad-180.png'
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
                logo: 'https://archive.org/images/services/pile-archive-logo.jpg'
            },
            {
                name: 'LAION-5B',
                url: 'https://laion.ai/blog/laion-5b',
                description: '开源大规模图文对数据集，58亿对',
                tags: ['图文对', '多模态'],
                logo: 'https://laion.ai/images/laion-logo.svg'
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
                name: 'Wikipedia',
                url: 'https://dumps.wikimedia.org',
                description: '维基百科完整数据 dumps',
                tags: ['百科数据', '多语言'],
                logo: 'https://en.wikipedia.org/static/images/project-logos/enwiki.png'
            },
            {
                name: '悟道数据集',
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
                name: 'Civitai',
                url: 'https://civitai.com',
                description: 'Stable Diffusion模型社区',
                tags: ['图像模型', '社区'],
                logo: 'https://civitai.com/favicon.ico'
            },
            {
                name: 'Replicate',
                url: 'https://replicate.com',
                description: 'AI模型托管和运行平台',
                tags: ['模型托管', 'API'],
                logo: 'https://replicate.com/favicon.ico'
            },
            {
                name: 'OpenLLM',
                url: 'https://openllm.com',
                description: '开源大模型部署平台',
                tags: ['LLM', '部署'],
                logo: 'https://openllm.com/favicon.ico'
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
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Pytorch_logo_2021.svg/480px-Pytorch_logo_2021.svg.png'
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
                logo: 'https://jax.readthedocs.io/en/latest/_static/jax_logo_256x256.png'
            },
            {
                name: 'Hugging Face Transformers',
                url: 'https://huggingface.co/transformers',
                description: 'NLP预训练模型库',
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
            }
        ]
    },

    // ==================== 推理部署 ====================
    inference: {
        title: '推理部署',
        icon: 'fa-rocket',
        color: '#E67E22',
        resources: [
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
                logo: 'https://avatars.githubusercontent.com/u/146276616?s=200&v=4'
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
                name: 'Triton Inference Server',
                url: 'https://developer.nvidia.com/nvidia-triton-inference-server',
                description: 'NVIDIA推理服务器',
                tags: ['推理', 'NVIDIA'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Nvidia_logo.svg/480px-Nvidia_logo.svg.png'
            },
            {
                name: 'ONNX Runtime',
                url: 'https://onnxruntime.ai',
                description: '跨平台推理引擎',
                tags: ['推理', 'ONNX'],
                logo: 'https://onnxruntime.ai/favicon.ico'
            },
            {
                name: 'TensorRT',
                url: 'https://developer.nvidia.com/tensorrt',
                description: 'NVIDIA高性能推理优化器',
                tags: ['推理', '优化'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Nvidia_logo.svg/480px-Nvidia_logo.svg.png'
            },
            {
                name: 'OpenVINO',
                url: 'https://docs.openvino.ai',
                description: 'Intel推理优化工具包',
                tags: ['推理', 'Intel'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Intel_logo.svg/480px-Intel_logo.svg.png'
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
                description: '轻量级向量数据库',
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
                logo: 'https://raw.githubusercontent.com/facebookresearch/faiss/main/faiss/static/faiss_logo.png'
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

    // ==================== MLOps ====================
    mlops: {
        title: 'MLOps',
        icon: 'fa-cogs',
        color: '#1ABC9C',
        resources: [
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
            },
            {
                name: 'Kubeflow',
                url: 'https://www.kubeflow.org',
                description: 'Kubernetes机器学习工具包',
                tags: ['MLOps', 'K8s'],
                logo: 'https://www.kubeflow.org/images/kubeflow-logo.svg'
            },
            {
                name: 'Ray',
                url: 'https://www.ray.io',
                description: '分布式机器学习计算框架',
                tags: ['分布式', '计算'],
                logo: 'https://ray.io/images/ray-logo.svg'
            },
            {
                name: 'Airflow',
                url: 'https://airflow.apache.org',
                description: '工作流编排平台',
                tags: ['工作流', '调度'],
                logo: 'https://airflow.apache.org/images/airflow-logo.png'
            },
            {
                name: 'Prefect',
                url: 'https://www.prefect.io',
                description: '现代数据工作流管理',
                tags: ['工作流', '数据'],
                logo: 'https://www.prefect.io/favicon.ico'
            },
            {
                name: 'Evidently AI',
                url: 'https://www.evidentlyai.com',
                description: 'ML模型监控和数据漂移检测',
                tags: ['监控', '数据漂移'],
                logo: 'https://www.evidentlyai.com/favicon.ico'
            },
            {
                name: 'Grafana',
                url: 'https://grafana.com',
                description: '可观测性平台',
                tags: ['监控', '可视化'],
                logo: 'https://grafana.com/static/img/grafana-logo.svg'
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
                name: 'MetaGPT',
                url: 'https://github.com/geekan/MetaGPT',
                description: '多Agent软件公司模拟',
                tags: ['Agent', '模拟'],
                logo: 'https://raw.githubusercontent.com/geekan/MetaGPT/main/docs/resources/metagpt-logo.png'
            },
            {
                name: 'ChatDev',
                url: 'https://github.com/OpenBMB/ChatDev',
                description: '虚拟软件公司Agent',
                tags: ['Agent', '软件'],
                logo: 'https://avatars.githubusercontent.com/u/143678282?s=200&v=4'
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
            }
        ]
    },

    // ==================== API聚合平台 ====================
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
            }
        ]
    },

    // ==================== AI应用工具 ====================
    applications: {
        title: 'AI应用工具',
        icon: 'fa-wand-magic',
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
                name: 'Midjourney',
                url: 'https://www.midjourney.com',
                description: 'AI图像生成工具',
                tags: ['图像生成', '艺术'],
                logo: 'https://www.midjourney.com/apple-touch-icon.png'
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
            }
        ]
    },

    // ==================== AI安全与伦理 ====================
    safety: {
        title: 'AI安全与伦理',
        icon: 'fa-shield-alt',
        color: '#E91E63',
        resources: [
            {
                name: 'AI Safety Alliance',
                url: 'https://aisafetyalliance.org',
                description: 'AI安全研究联盟',
                tags: ['安全', '研究'],
                logo: 'https://aisafetyalliance.org/favicon.ico'
            },
            {
                name: 'Center for AI Safety',
                url: 'https://centerforaisafety.org',
                description: 'AI安全研究中心',
                tags: ['安全', '研究'],
                logo: 'https://centerforaisafety.org/favicon.ico'
            },
            {
                name: 'OpenAI Safety',
                url: 'https://openai.com/research#safety',
                description: 'OpenAI安全研究',
                tags: ['安全', 'OpenAI'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/ChatGPT_logo.svg/480px-ChatGPT_logo.svg.png'
            },
            {
                name: 'Anthropic Safety',
                url: 'https://www.anthropic.com/index/research',
                description: 'Anthropic安全研究',
                tags: ['安全', 'Anthropic'],
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Claude_logo.svg/480px-Claude_logo.svg.png'
            },
            {
                name: 'FHI',
                url: 'https://www.fhi.ox.ac.uk',
                description: '牛津未来人类研究所',
                tags: ['AI伦理', '研究'],
                logo: 'https://www.fhi.ox.ac.uk/favicon.ico'
            },
            {
                name: 'MIRI',
                url: 'https://intelligence.org',
                description: '机器智能研究所',
                tags: ['AI安全', '研究'],
                logo: 'https://intelligence.org/favicon.ico'
            },
            {
                name: 'AI Ethics Lab',
                url: 'https://aiethicslab.org',
                description: 'AI伦理研究实验室',
                tags: ['伦理', '研究'],
                logo: 'https://aiethicslab.org/favicon.ico'
            },
            {
                name: 'Partnership on AI',
                url: 'https://www.partnershiponai.org',
                description: 'AI合作伙伴组织',
                tags: ['伦理', '合作'],
                logo: 'https://www.partnershiponai.org/favicon.ico'
            }
        ]
    },

    // ==================== AI标准与法规 ====================
    standards: {
        title: '标准与法规',
        icon: 'fa-file-check',
        color: '#00BCD4',
        resources: [
            {
                name: 'EU AI Act',
                url: 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1198',
                description: '欧盟AI法案',
                tags: ['法规', '欧盟'],
                logo: 'https://europa.eu/favicon.ico'
            },
            {
                name: '中国生成式AI服务管理暂行办法',
                url: 'http://www.cac.gov.cn/2023-07/13/c_1690886327028504.htm',
                description: '中国AI法规',
                tags: ['法规', '中国'],
                logo: 'https://www.cac.gov.cn/favicon.ico'
            },
            {
                name: 'NIST AI RMF',
                url: 'https://www.nist.gov/ai-risk-management-framework',
                description: 'NIST AI风险管理框架',
                tags: ['标准', '美国'],
                logo: 'https://www.nist.gov/favicon.ico'
            },
            {
                name: 'ISO/IEC 42001',
                url: 'https://www.iso.org/standard/79681.html',
                description: 'AI管理体系标准',
                tags: ['标准', 'ISO'],
                logo: 'https://www.iso.org/favicon.ico'
            },
            {
                name: 'IEEE AI Standards',
                url: 'https://standards.ieee.org/topic/ai.html',
                description: 'IEEE AI标准',
                tags: ['标准', 'IEEE'],
                logo: 'https://www.ieee.org/favicon.ico'
            },
            {
                name: 'OECD AI Principles',
                url: 'https://www.oecd.org/digital/ai-principles/',
                description: 'OECD AI原则',
                tags: ['原则', '国际'],
                logo: 'https://www.oecd.org/favicon.ico'
            },
            {
                name: 'UN AI Advisory Body',
                url: 'https://www.un.org/ai-advisory-body',
                description: '联合国AI顾问机构',
                tags: ['国际', 'AI治理'],
                logo: 'https://www.un.org/favicon.ico'
            }
        ]
    },

    // ==================== AI行业应用 ====================
    industry: {
        title: '行业应用',
        icon: 'fa-industry',
        color: '#FF9800',
        resources: [
            {
                name: '医疗AI',
                url: 'https://www.nature.com/subjects/ai-in-medicine',
                description: 'AI在医疗健康领域的应用',
                tags: ['医疗', '垂直'],
                logo: 'https://www.nature.com/favicon.ico'
            },
            {
                name: '金融AI',
                url: 'https://www.fca.org.uk/ai-and-machine-learning',
                description: 'AI在金融服务中的应用',
                tags: ['金融', '垂直'],
                logo: 'https://www.fca.org.uk/favicon.ico'
            },
            {
                name: '制造AI',
                url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-future-of-ai-in-manufacturing',
                description: 'AI在制造业中的应用',
                tags: ['制造', '垂直'],
                logo: 'https://www.mckinsey.com/favicon.ico'
            },
            {
                name: '教育AI',
                url: 'https://www.ed.gov/edtech/ai',
                description: 'AI在教育领域的应用',
                tags: ['教育', '垂直'],
                logo: 'https://www.ed.gov/favicon.ico'
            },
            {
                name: '零售AI',
                url: 'https://www.retaildive.com/topic/ai/',
                description: 'AI在零售行业的应用',
                tags: ['零售', '垂直'],
                logo: 'https://www.retaildive.com/favicon.ico'
            },
            {
                name: '交通AI',
                url: 'https://www.nhtsa.gov/technology-innovation/automated-vehicles',
                description: 'AI在自动驾驶和交通领域',
                tags: ['交通', '自动驾驶'],
                logo: 'https://www.nhtsa.gov/favicon.ico'
            },
            {
                name: '能源AI',
                url: 'https://www.iea.org/topics/artificial-intelligence',
                description: 'AI在能源和电力领域的应用',
                tags: ['能源', '电力'],
                logo: 'https://www.iea.org/favicon.ico'
            },
            {
                name: '农业AI',
                url: 'https://www.fao.org/ai/',
                description: 'AI在农业领域的应用',
                tags: ['农业', '垂直'],
                logo: 'https://www.fao.org/favicon.ico'
            }
        ]
    },

    // ==================== 学习资源 ====================
    learning: {
        title: '学习资源',
        icon: 'fa-graduation-cap',
        color: '#607D8B',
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
                name: 'Papers with Code',
                url: 'https://paperswithcode.com',
                description: '论文+代码对照学习',
                tags: ['论文', '代码'],
                logo: 'https://paperswithcode.com/static/img/logo.png'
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
            }
        ]
    },

    // ==================== AI资讯 ====================
    news: {
        title: 'AI资讯',
        icon: 'fa-newspaper',
        color: '#009688',
        resources: [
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
                description: 'Jack Clark AI Newsletter',
                tags: ['资讯', 'Newsletter'],
                logo: 'https://importai.substack.com/favicon.ico'
            },
            {
                name: 'Ben\'s Bites',
                url: 'https://bensbites.beehiiv.com',
                description: 'AI产品快讯',
                tags: ['资讯', '产品'],
                logo: 'https://bensbites.beehiiv.com/favicon.ico'
            },
            {
                name: 'MIT Technology Review',
                url: 'https://www.technologyreview.com/topic/artificial-intelligence',
                description: 'MIT科技评论AI板块',
                tags: ['资讯', '学术'],
                logo: 'https://www.technologyreview.com/favicon.ico'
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
            },
            {
                name: '36氪AI',
                url: 'https://36kr.com/information/AI',
                description: '36氪AI资讯',
                tags: ['中文', '资讯'],
                logo: 'https://www.36kr.com/favicon.ico'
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
                logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Pytorch_logo_2021.svg/480px-Pytorch_logo_2021.svg.png'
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
                logo: 'https://avatars.githubusercontent.com/u/146276616?s=200&v=4'
            },
            {
                name: 'vLLM',
                url: 'https://github.com/vllm-project/vllm',
                description: '高效LLM推理引擎，Star 25k+',
                tags: ['推理', 'LLM'],
                logo: 'https://vllm.ai/img/vllm-logo.svg'
            },
            {
                name: 'Ollama',
                url: 'https://github.com/ollama/ollama',
                description: '本地LLM运行平台，Star 80k+',
                tags: ['本地', '运行'],
                logo: 'https://ollama.ai/public/ollama-logo.svg'
            }
        ]
    },

    // ==================== 提示词工程 ====================
    promptEngineering: {
        title: '提示词工程',
        icon: 'fa-keyboard',
        color: '#9E9E9E',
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
                name: 'MMLU',
                url: 'https://paperswithcode.com/sota/multi-task-language-understanding-on-mmlu',
                description: '大规模多任务语言理解',
                tags: ['评估', '知识'],
                logo: 'https://paperswithcode.com/static/img/logo.png'
            },
            {
                name: 'AlpacaEval',
                url: 'https://tatsu-lab.github.io/alpaca_eval',
                description: '指令跟随评估',
                tags: ['评估', '指令'],
                logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png'
            }
        ]
    },

    // ==================== 社区论坛 ====================
    community: {
        title: '社区论坛',
        icon: 'fa-users',
        color: '#F44336',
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
