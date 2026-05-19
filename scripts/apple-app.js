(function() {
  // ===== 苹果风格通用应用 =====

  // 主题切换
  function initThemeToggle() {
    const toggle = document.querySelector('#themeToggle');
    if (!toggle) return;
    const getTheme = () => {
      try { return localStorage.getItem('aiTheme') || 'light'; } catch (e) { return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
    };
    const setTheme = (theme) => {
      document.documentElement.setAttribute('data-theme', theme);
      try { localStorage.setItem('aiTheme', theme); } catch (e) {}
    };
    setTheme(getTheme());
    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      setTheme(current === 'light' ? 'dark' : 'light');
    });
  }

  // 侧边栏导航交互
  function initSidebarNav() {
    const navItems = document.querySelectorAll('.panel-nav .nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        navItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
      });
    });
  }

  // 渲染工具卡片
  function renderToolCard(tool) {
    return `
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">${tool.name || '未命名'}</h3>
                <span class="card-subtitle">${tool.provider || ''}</span>
            </div>
            <div class="card-body">
                <p class="card-desc">${tool.description || ''}</p>
                <div class="card-meta">
                    ${tool.category ? `<span class="card-tag">${tool.category}</span>` : ''}
                    ${tool.price ? `<span class="card-tag">${tool.price}</span>` : ''}
                </div>
            </div>
            <div class="card-actions">
                <button class="btn btn-outline">详情</button>
                ${tool.website ? `<a href="${tool.website}" class="btn btn-primary" target="_blank">访问</a>` : ''}
            </div>
        </div>
    `;
  }

  // 渲染新闻卡片
  function renderNewsCard(news) {
    const categoryLabels = {
      model: '大模型',
      investment: '投融资',
      policy: '政策法规',
      research: '技术研究',
      product: '产品发布'
    };
    const category = categoryLabels[news.categoryKey] || news.category || '其他';

    return `
        <div class="news-card">
            <div class="news-card-image">
                <i class="fas fa-newspaper"></i>
            </div>
            <div class="news-card-content">
                <span class="news-card-category">${category}</span>
                <h3 class="news-card-title">${news.title || ''}</h3>
                <p class="news-card-description">${news.summary || ''}</p>
                <div class="news-card-footer">
                    <div class="news-card-author">
                        <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(news.source || 'AI')}&background=random" alt="${news.source}">
                        <span>${news.source || 'AI百事通'}</span>
                    </div>
                    <div class="news-card-time">
                        <i class="fas fa-clock"></i>
                        <span>${news.date || ''}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
  }

  // 渲染模型卡片
  function renderModelCard(model) {
    return `
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">${model.name || '未命名'}</h3>
                <span class="card-subtitle">${model.developer || ''}</span>
            </div>
            <div class="card-body">
                <p class="card-desc">${model.description || ''}</p>
                <div class="card-meta">
                    ${model.type ? `<span class="card-tag">${model.type}</span>` : ''}
                    ${model.parameters ? `<span class="card-tag">${model.parameters}</span>` : ''}
                </div>
            </div>
            <div class="card-actions">
                <button class="btn btn-outline">详情</button>
                ${model.website ? `<a href="${model.website}" class="btn btn-primary" target="_blank">访问</a>` : ''}
            </div>
        </div>
    `;
  }

  // 加载工具数据
  function loadTools() {
    const contentGrid = document.querySelector('#contentGrid');
    if (!contentGrid || typeof getToolsData !== 'function') return;

    const tools = getToolsData().slice(0, 12);
    contentGrid.innerHTML = tools.map(renderToolCard).join('');
  }

  // 加载新闻数据
  function loadNews() {
    const contentGrid = document.querySelector('#contentGrid');
    if (!contentGrid || typeof getNewsData !== 'function') return;

    const news = getNewsData().slice(0, 9);
    contentGrid.innerHTML = news.map(renderNewsCard).join('');
  }

  // 加载模型数据
  function loadModels() {
    const contentGrid = document.querySelector('#contentGrid');
    if (!contentGrid || typeof getModelsData !== 'function') return;

    const models = getModelsData().slice(0, 9);
    contentGrid.innerHTML = models.map(renderModelCard).join('');
  }

  // 主初始化
  document.addEventListener('DOMContentLoaded', () => {
    try {
      initThemeToggle();
      initSidebarNav();
      
      // 根据页面加载对应数据
      if (window.location.pathname.includes('tools.html')) {
        loadTools();
      } else if (window.location.pathname.includes('news.html')) {
        loadNews();
      } else if (window.location.pathname.includes('models.html')) {
        loadModels();
      }
    } catch (e) {
      console.error('[AI百事通] 初始化失败:', e);
    }
  });
})();
