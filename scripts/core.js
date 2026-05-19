/**
 * AI百事通 - 统一核心模块
 */

(function() {
  // 主题切换
  function initTheme() {
    const toggle = document.querySelector('#themeToggle');
    if (!toggle) return;
    
    const getTheme = function() {
      try {
        return localStorage.getItem('aiTheme') || 'light';
      } catch (e) {
        return 'light';
      }
    };
    
    const setTheme = function(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      try {
        localStorage.setItem('aiTheme', theme);
      } catch (e) {}
    };
    
    setTheme(getTheme());
    
    toggle.addEventListener('click', function() {
      setTheme(getTheme() === 'light' ? 'dark' : 'light');
    });
  }

  // 移动端导航
  function initMobileNav() {
    const menuBtn = document.querySelector('#mobileMenuBtn');
    const mobileNav = document.querySelector('#mobileNav');
    const overlay = document.querySelector('#mobileNavOverlay');
    
    if (!menuBtn || !mobileNav || !overlay) return;
    
    const openMenu = function() {
      menuBtn.classList.add('active');
      mobileNav.classList.add('active');
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    };
    
    const closeMenu = function() {
      menuBtn.classList.remove('active');
      mobileNav.classList.remove('active');
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    };
    
    menuBtn.addEventListener('click', function() {
      if (mobileNav.classList.contains('active')) {
        closeMenu();
      } else {
        openMenu();
      }
    });
    
    overlay.addEventListener('click', closeMenu);
    
    mobileNav.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', closeMenu);
    });
  }

  // 回到顶部
  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    const nav = document.querySelector('.huawei-nav');
    
    if (!btn || !nav) return;
    
    window.addEventListener('scroll', function() {
      const y = window.scrollY;
      btn.classList.toggle('visible', y > 400);
      nav.classList.toggle('scrolled', y > 50);
    });
    
    btn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 导出到全局
  window.initTheme = initTheme;
  window.initMobileNav = initMobileNav;
  window.initBackToTop = initBackToTop;

  // 自动初始化
  document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    initMobileNav();
    initBackToTop();
  });
})();
