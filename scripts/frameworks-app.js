(function() {
  // ===== AI frameworks 页面应用 =====

  // 主题切换
  function initThemeToggle() {
    const toggle = document.querySelector('#themeToggle');
    if (!toggle) return;
    const getTheme = () => {
      try { return localStorage.getItem('aiTheme') || 'light'; } catch (e) { return 'light'; }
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

  // 移动端导航
  function initMobileNav() {
    const menuBtn = document.querySelector('#mobileMenuBtn');
    const mobileNav = document.querySelector('#mobileNav');
    const overlay = document.querySelector('#mobileNavOverlay');
    if (!menuBtn || !mobileNav || !overlay) return;
    function openMenu() {
      menuBtn.classList.add('active');
      mobileNav.classList.add('active');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    function closeMenu() {
      menuBtn.classList.remove('active');
      mobileNav.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
    menuBtn.addEventListener('click', () => {
      mobileNav.classList.contains('active') ? closeMenu() : openMenu();
    });
    overlay.addEventListener('click', closeMenu);
    mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  }

  // 渲染 frameworks 卡片
  function renderFrameworkCard(item) {
    const desc = (item.description || '').substring(0, 120);
    return `
        <article class="knowledge-card">
            <div class="knowledge-icon">
                <i class="fas fa-building"></i>
            </div>
            <div class="knowledge-content">
                <span class="knowledge-tag">${item.category || item.type || item.region || ''}</span>
                <h3>${item.name || '未命名'}</h3>
                <p>${desc}${(item.description || '').length > 120 ? '...' : ''}</p>
                <div class="knowledge-meta">
                    ${item.website ? `<span><i class="fas fa-globe"></i> <a href="${item.website}" target="_blank">官网</a></span>` : ''}
                </div>
            </div>
        </article>
    `;
  }

  // 加载数据
  function loadData() {
    const grid = document.querySelector('#frameworksGrid');
    const countEl = document.querySelector('#frameworkCount');
    if (!grid || typeof getFrameworksData !== 'function') return;
    
    const data = getFrameworksData();
    if (countEl) countEl.textContent = data.length;
    
    if (data.length > 0) {
      grid.innerHTML = data.map(renderFrameworkCard).join('');
    } else {
      grid.innerHTML = '<p style="color: var(--hw-gray); text-align: center; padding: 40px; width: 100%;">暂无数据</p>';
    }
  }

  // 回到顶部按钮 + 导航栏滚动阴影
  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    const nav = document.querySelector('.huawei-nav');
    if (!btn || !nav) return;
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) btn.classList.add('visible');
      else btn.classList.remove('visible');
      if (window.scrollY > 50) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // 主初始化
  document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initMobileNav();
    initBackToTop();
    loadData();
  });
})();
