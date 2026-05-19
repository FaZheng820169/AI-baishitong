// ===== AI资源页面应用 =====

let currentCategory = '全部';
let searchQuery = '';

function getTotalResourceCount() {
    let count = 0;
    Object.values(window.aiResourcesDatabase).forEach(cat => {
        if (cat.resources) count += cat.resources.length;
    });
    return count;
}

function initCategoryNavigation() {
    const categoryList = $('#categoryList');
    if (!categoryList || !window.aiResourcesDatabase) return;
    const categories = Object.keys(window.aiResourcesDatabase);
    let html = `<div class="category-item${currentCategory==='全部'?' active':''}" data-category="全部"><i class="fas fa-th-large"></i><span>全部资源</span><span class="category-count">${getTotalResourceCount()}</span></div>`;
    categories.forEach(catKey => {
        const cat = window.aiResourcesDatabase[catKey];
        html += `<div class="category-item${currentCategory===catKey?' active':''}" data-category="${catKey}"><i class="fas ${cat.icon}"></i><span>${cat.title}</span><span class="category-count">${cat.resources.length}</span></div>`;
    });
    categoryList.innerHTML = html;
    categoryList.querySelectorAll('.category-item').forEach(item => {
        item.addEventListener('click', () => {
            categoryList.querySelectorAll('.category-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            currentCategory = item.dataset.category;
            renderResources();
        });
    });
}

function initSearch() {
    const input = $('#resourceSearch');
    if (!input) return;
    input.addEventListener('input', e => {
        searchQuery = e.target.value.toLowerCase();
        renderResources();
    });
}

function renderResourceCard(resource, categoryKey, category) {
    const tagsHtml = resource.tags.map(tag => `<span class="resource-tag" style="background:${category.color}15;color:${category.color}">${tag}</span>`).join('');
    let logoUrl = resource.logo || '';
    if (!logoUrl && resource.url) {
        try { const domain = new URL(resource.url).hostname; logoUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`; } catch(e) {}
    }
    return `
        <a href="${resource.url}" target="_blank" class="resource-card">
            <div class="resource-card-header">
                <div class="resource-logo">
                    ${logoUrl ? `<img src="${logoUrl}" alt="${resource.name}" onerror="this.style.display='none';this.parentElement.querySelector('.resource-logo-fallback').style.display='flex'">` : ''}
                    <div class="resource-logo-fallback" style="display:${logoUrl?'none':'flex'};background:${category.color}15">
                        <i class="fas fa-globe" style="color:${category.color}"></i>
                    </div>
                </div>
                <div class="resource-title">
                    <h3>${resource.name}</h3>
                    <p class="resource-description">${resource.description}</p>
                </div>
            </div>
            <div class="resource-tags">${tagsHtml}</div>
        </a>`;
}

function renderResources() {
    const resourceGrid = $('#resourceGrid');
    if (!resourceGrid || !window.aiResourcesDatabase) return;
    let html = '';
    let count = 0;
    if (currentCategory === '全部') {
        Object.keys(window.aiResourcesDatabase).forEach(catKey => {
            const cat = window.aiResourcesDatabase[catKey];
            const filteredResources = cat.resources.filter(r => {
                if (!searchQuery) return true;
                return r.name.toLowerCase().includes(searchQuery) || r.description.toLowerCase().includes(searchQuery) || r.tags.some(t => t.toLowerCase().includes(searchQuery));
            });
            if (filteredResources.length === 0) return;
            html += `<div class="resource-category">
                <div class="category-header">
                    <div class="category-title"><i class="fas ${cat.icon}" style="color:${cat.color}"></i><h2>${cat.title}</h2></div>
                    <span class="category-badge" style="background:${cat.color}">${cat.resources.length}个资源</span>
                </div>
                <div class="resource-list">${filteredResources.map(r => renderResourceCard(r, catKey, cat)).join('')}</div>
            </div>`;
            count += filteredResources.length;
        });
    } else {
        const cat = window.aiResourcesDatabase[currentCategory];
        if (cat) {
            const filteredResources = cat.resources.filter(r => {
                if (!searchQuery) return true;
                return r.name.toLowerCase().includes(searchQuery) || r.description.toLowerCase().includes(searchQuery) || r.tags.some(t => t.toLowerCase().includes(searchQuery));
            });
            html += `<div class="resource-category">
                <div class="category-header">
                    <div class="category-title"><i class="fas ${cat.icon}" style="color:${cat.color}"></i><h2>${cat.title}</h2></div>
                    <span class="category-badge" style="background:${cat.color}">${cat.resources.length}个资源</span>
                </div>
                <div class="resource-list">${filteredResources.map(r => renderResourceCard(r, currentCategory, cat)).join('')}</div>
            </div>`;
            count = filteredResources.length;
        }
    }
    resourceGrid.innerHTML = count ? html : `<div class="empty-state"><i class="fas fa-search"></i><h3>未找到相关资源</h3><p>尝试更换关键词或浏览其他分类</p></div>`;
    const statsEl = $('#resourceStats');
    if (statsEl) statsEl.textContent = `共 ${count} 个资源`;
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileNav();
    initBackToTop();
    initCategoryNavigation();
    initSearch();
    renderResources();
});
