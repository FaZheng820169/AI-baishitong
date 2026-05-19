// ===== AI工具页面应用 =====

let currentCategory = 'all';
let searchQuery = '';
let currentSort = 'popular';
let filterFree = true;
let filterAI = false;
let filterPopular = false;
const ITEMS_PER_PAGE = 12;
let currentPage = 1;
let totalPages = 1;

function getToolIcon(tool) {
    const iconMap = {
        'text':'fa-file-text','image':'fa-image','image-edit':'fa-image',
        'code':'fa-code','audio':'fa-headphones','music':'fa-music',
        'video':'fa-video','productivity':'fa-rocket','design':'fa-palette',
        '3d':'fa-cube','chatbot':'fa-robot','data':'fa-chart-bar',
        'education':'fa-graduation-cap','face':'fa-smile','fintech':'fa-coins',
        'gamedev':'fa-gamepad','health':'fa-heartbeat','legal':'fa-gavel',
        'marketing':'fa-bullhorn','search':'fa-search','translate':'fa-language'
    };
    return iconMap[tool.categoryKey] || 'fa-wrench';
}

function getPricingClass(tool) {
    if (!tool.pricing) return 'freemium';
    const p = tool.pricing.toLowerCase();
    if (p.includes('免费')||p.includes('free')||p.includes('开源')) return 'free';
    if (p.includes('付费')||p.includes('paid')) return 'paid';
    return 'freemium';
}

function getPricingText(tool) {
    return tool.pricing || '免费增值';
}

function renderToolCard(tool) {
    return `
        <article class="tool-card">
            <div class="tool-card-header">
                <div class="tool-icon"><i class="fas ${getToolIcon(tool)}"></i></div>
                <div class="tool-info">
                    <h3>${tool.name||'未命名'}</h3>
                    <span class="tool-category">${tool.category||''}</span>
                </div>
            </div>
            <p class="tool-description">${tool.description||''}</p>
            <div class="tool-meta">
                ${tool.rating?`<div class="tool-rating"><i class="fas fa-star"></i><span>${tool.rating}</span></div>`:''}
            </div>
            <div class="tool-footer">
                <span class="tool-pricing ${getPricingClass(tool)}">${getPricingText(tool)}</span>
                <div class="tool-links">
                    ${tool.website?`<a href="${tool.website}" target="_blank" class="tool-link">访问</a>`:''}
                </div>
            </div>
        </article>`;
}

function filterAndSortTools(tools) {
    let filtered = [...tools];
    if (searchQuery) {
        const q = searchQuery.toLowerCase();
        filtered = filtered.filter(t => t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
    }
    if (currentCategory !== 'all') {
        filtered = filtered.filter(t => t.categoryKey === currentCategory);
    }
    if (filterFree) {
        filtered = filtered.filter(t => {
            if (!t.pricing) return true;
            const p = t.pricing.toLowerCase();
            return p.includes('免费')||p.includes('free')||p.includes('freemium');
        });
    }
    if (filterAI) filtered = filtered.filter(t => t.ai === true);
    if (filterPopular) filtered = filtered.filter(t => t.popular === true);
    switch (currentSort) {
        case 'rating': filtered.sort((a,b)=>(b.rating||0)-(a.rating||0)); break;
        case 'newest': filtered.sort((a,b)=>new Date(b.date||'2000-01')-new Date(a.date||'2000-01')); break;
        default: filtered.sort((a,b)=>(b.popular?1:0)-(a.popular?1:0));
    }
    return filtered;
}

function renderPagination(totalItems) {
    const container = $('#pagination');
    if (!container) return;
    totalPages = Math.ceil(totalItems/ITEMS_PER_PAGE);
    if (totalPages <= 1) { container.innerHTML=''; return; }
    let h = '';
    h += `<button class="page-btn${currentPage===1?' disabled':''}" data-page="${currentPage-1}"${currentPage===1?' disabled':''}><i class="fas fa-chevron-left"></i></button>`;
    const mv = 5;
    let sp = Math.max(1, currentPage-Math.floor(mv/2));
    let ep = Math.min(totalPages, sp+mv-1);
    if (ep-sp < mv-1) sp = Math.max(1, ep-mv+1);
    if (sp > 1) { h += `<button class="page-btn" data-page="1">1</button>`; if (sp>2) h += '<span class="page-ellipsis">...</span>'; }
    for (let i=sp; i<=ep; i++) h += `<button class="page-btn${i===currentPage?' active':''}" data-page="${i}">${i}</button>`;
    if (ep < totalPages) { if (ep<totalPages-1) h += '<span class="page-ellipsis">...</span>'; h += `<button class="page-btn" data-page="${totalPages}">${totalPages}</button>`; }
    h += `<button class="page-btn${currentPage===totalPages?' disabled':''}" data-page="${currentPage+1}"${currentPage===totalPages?' disabled':''}><i class="fas fa-chevron-right"></i></button>`;
    h += `<span class="page-info">第 ${currentPage}/${totalPages} 页，共 ${totalItems} 条</span>`;
    container.innerHTML = h;
    container.querySelectorAll('.page-btn:not(.disabled)').forEach(b => {
        b.addEventListener('click', () => {
            const p = parseInt(b.dataset.page);
            if (p>=1&&p<=totalPages) { currentPage=p; loadTools(); $('#toolsGrid')?.scrollIntoView({behavior:'smooth',block:'start'}); }
        });
    });
}

function loadTools() {
    const grid = $('#toolsGrid');
    const countEl = $('#toolCount');
    if (!grid) return;
    let tools = Data.getTools();
    tools = filterAndSortTools(tools);
    if (countEl) countEl.textContent = tools.length;
    const start = (currentPage-1)*ITEMS_PER_PAGE;
    const pageTools = tools.slice(start, start+ITEMS_PER_PAGE);
    grid.innerHTML = pageTools.length ? pageTools.map(renderToolCard).join('') : '<p style="color:var(--text-tertiary);text-align:center;padding:40px;width:100%">没有找到匹配的工具</p>';
    renderPagination(tools.length);
}

function initCategoryNav() {
    $$('.category-item').forEach(item => {
        item.addEventListener('click', () => {
            $$('.category-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            currentCategory = item.dataset.category;
            currentPage = 1;
            loadTools();
        });
    });
}

function initSearch() {
    const input = $('#toolSearch');
    if (!input) return;
    let timer;
    const search = () => { searchQuery = input.value.trim(); currentPage = 1; loadTools(); };
    input.addEventListener('keyup', e => { if (e.key==='Enter') search(); });
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(search, 300); });
}

function initSort() {
    $('#sortBy')?.addEventListener('change', e => { currentSort = e.target.value; currentPage = 1; loadTools(); });
}

function initFilters() {
    document.querySelector('input[name="free"]')?.addEventListener('change', e => { filterFree = e.target.checked; currentPage = 1; loadTools(); });
    document.querySelector('input[name="ai"]')?.addEventListener('change', e => { filterAI = e.target.checked; currentPage = 1; loadTools(); });
    document.querySelector('input[name="popular"]')?.addEventListener('change', e => { filterPopular = e.target.checked; currentPage = 1; loadTools(); });
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileNav();
    initBackToTop();
    initCategoryNav();
    initSearch();
    initSort();
    initFilters();
    loadTools();
});
