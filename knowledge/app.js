document.addEventListener('DOMContentLoaded', function() {
    initKnowledgeApp();
});


function initBackToTop() {
    const btn = document.getElementById('backToTop');
    const nav = document.querySelector('.huawei-nav');
    if (!btn || !nav) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) { btn.classList.add('visible'); }
        else { btn.classList.remove('visible'); }
        if (window.scrollY > 50) { nav.classList.add('scrolled'); }
        else { nav.classList.remove('scrolled'); }
    });
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function initKnowledgeApp() {
    const domUtils = DOMUtils;
    const themeService = ThemeService;
    const contentService = ContentService;
    const navigationComponent = NavigationComponent;
    
    contentService.init(KnowledgeData);
    navigationComponent.init(domUtils, NavigationData, contentService);
    
    themeService.init('#themeToggle');
    
    const sidebar = domUtils.$('.knowledge-sidebar .nav-tree-container');
    if (sidebar) {
        navigationComponent.render(sidebar);
        // 初始化时加载默认内容
        navigationComponent.updateContent('home');
    }
    
    setupMobileMenu();
    initBackToTop();
    setupSidebarToggle();
}

function setupMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const overlay = document.getElementById('mobileNavOverlay');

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
        if (mobileNav.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    overlay.addEventListener('click', closeMenu);

    const mobileLinks = mobileNav.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });
}

function setupSidebarToggle() {
    const toggleBtn = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
            updateToggleIcon(toggleBtn, sidebar.classList.contains('collapsed'));
        });
    }
}

function updateToggleIcon(btn, isCollapsed) {
    const svg = btn.querySelector('svg');
    if (isCollapsed) {
        svg.innerHTML = `
            <polyline points="9 6 15 12 9 18"/>
        `;
    } else {
        svg.innerHTML = `
            <polyline points="15 6 9 12 15 18"/>
        `;
    }
}
