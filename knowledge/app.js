document.addEventListener('DOMContentLoaded', function () {
  ContentService.init(KnowledgeData);
  NavigationComponent.init(DOMUtils, NavigationData, ContentService);

  var container = document.querySelector('.nav-tree-container');
  if (container) {
    NavigationComponent.render(container);
    NavigationComponent.updateContent('home');
  }

  var toggleBtn = document.getElementById('sidebarToggle');
  var sidebar = document.getElementById('sidebar');
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', function () {
      sidebar.classList.toggle('collapsed');
      var svg = toggleBtn.querySelector('svg');
      if (sidebar.classList.contains('collapsed')) {
        svg.innerHTML = '<polyline points="9 6 15 12 9 18"/>';
      } else {
        svg.innerHTML = '<polyline points="15 6 9 12 15 18"/>';
      }
    });
  }
});
