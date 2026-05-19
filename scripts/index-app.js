/**
 * AI百事通 - 首页应用
 */

(function() {
  // 渲染新闻卡片
  function renderNewsCard(item) {
    const title = item.title || item.name || '';
    const desc = item.summary || item.description || '';
    const tags = item.tags || [];
    const tag = tags.length > 0 ? tags[0] : (item.category || '资源');
    const url = item.url || item.website || 'news.html';
    
    return `
      <a href="${url}" target="_blank" class="news-card">
        <div class="news-card-icon"><i class="fas fa-newspaper"></i></div>
        <div class="news-card-content">
          <div class="news-card-category">${tag}</div>
          <h3 class="news-card-title">${title}</h3>
          <p class="news-card-desc">${desc}</p>
          <div class="news-card-meta"><span>AI百事通</span></div>
        </div>
      </a>
    `;
  }

  // 渲染工具卡片
  function renderToolCard(tool) {
    return `
      <a href="${tool.website || 'tools.html'}" target="_blank" class="tool-card">
        ${tool.image ? `<div class="tool-card-image"><img src="${tool.image}" alt="${tool.name}"></div>` : ''}
        <div class="tool-card-content">
          <div class="tool-card-title">${tool.name || '未命名'}</div>
          <div class="tool-card-provider">${tool.provider || tool.category || ''}</div>
          <p class="tool-card-desc">${tool.description || ''}</p>
          <div class="tool-card-tags">
            ${tool.category ? `<span class="tool-tag">${tool.category}</span>` : ''}
            ${tool.pricing ? `<span class="tool-tag">${tool.pricing}</span>` : ''}
            ${tool.rating ? `<span class="tool-tag rating">${tool.rating} ★</span>` : ''}
          </div>
        </div>
      </a>
    `;
  }

  // 加载数据
  function loadData() {
    const newsGrid = document.querySelector('#newsGrid');
    const toolsGrid = document.querySelector('#toolsGrid');
    
    if (newsGrid && typeof getNewsData === 'function') {
      const news = getNewsData().slice(0, 4);
      newsGrid.innerHTML = news.length ? news.map(renderNewsCard).join('') : '<p style="color: var(--text-tertiary); text-align: center; padding: 40px;">暂无数据</p>';
    }
    
    if (toolsGrid && typeof getToolsData === 'function') {
      const tools = getToolsData().slice(0, 6);
      toolsGrid.innerHTML = tools.length ? tools.map(renderToolCard).join('') : '<p style="color: var(--text-tertiary); text-align: center; padding: 40px;">暂无数据</p>';
    }
  }

  // 页面初始化
  document.addEventListener('DOMContentLoaded', function() {
    loadData();
  });
})();
