document.addEventListener('DOMContentLoaded', function() {
    initKnowledgeApp();
});

function initKnowledgeApp() {
    var domUtils = DOMUtils;
    var contentService = ContentService;
    var navigationComponent = NavigationComponent;

    contentService.init(KnowledgeData);
    navigationComponent.init(domUtils, NavigationData, contentService);

    var sidebar = domUtils.$('.knowledge-sidebar .nav-tree-container');
    if (sidebar) {
        navigationComponent.render(sidebar);
        navigationComponent.updateContent('home');
    }

    setupSidebarToggle();
}

function setupSidebarToggle() {
    var toggleBtn = document.getElementById('sidebarToggle');
    var sidebar = document.getElementById('sidebar');

    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
            updateToggleIcon(toggleBtn, sidebar.classList.contains('collapsed'));
        });
    }
}

function updateToggleIcon(btn, isCollapsed) {
    var svg = btn.querySelector('svg');
    if (isCollapsed) {
        svg.innerHTML = '<polyline points="9 6 15 12 9 18"/>';
    } else {
        svg.innerHTML = '<polyline points="15 6 9 12 15 18"/>';
    }
}
