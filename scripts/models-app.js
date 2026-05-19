// ===== AI模型页面应用 =====

let currentView = 'grid';
let searchQuery = '';
let currentSort = 'featured';

function getInitials(name) { return name ? name.charAt(0).toUpperCase() : 'AI'; }

function getPricingText(model) {
    if (!model.pricing) return '未知';
    if (model.pricing.free) return '免费';
    if (model.pricing.preview) return '内测中';
    if (model.pricing.input) return '按量付费';
    if (model.pricing.paid) return model.pricing.paid;
    return '付费';
}

function getPricingClass(model) {
    if (!model.pricing) return '';
    if (model.pricing.free) return 'free';
    return 'paid';
}

function renderModelCardGrid(model) {
    const capabilities = (model.capabilities||[]).slice(0,4);
    return `<article class="model-card model-card-grid">
        <div class="model-header">
            <div class="model-avatar">${getInitials(model.name)}</div>
            <div class="model-info">
                <h3>${model.name||'未命名'}</h3>
                <div class="company">${model.company||''}</div>
                ${model.rating?`<div class="model-rating"><i class="fas fa-star"></i><span>${model.rating}</span></div>`:''}
            </div>
        </div>
        <div class="model-meta">
            <div class="meta-item"><label>分类</label><value>${model.category||'-'}</value></div>
            <div class="meta-item"><label>参数量</label><value>${model.parameters||'-'}</value></div>
            ${model.contextWindow?`<div class="meta-item"><label>上下文</label><value>${model.contextWindow}</value></div>`:''}
            <div class="meta-item"><label>发布时间</label><value>${model.releaseDate||'-'}</value></div>
        </div>
        ${capabilities.length?`<div class="model-capabilities"><label>核心能力</label><div class="capability-tags">${capabilities.map(c=>`<span class="capability-tag">${c}</span>`).join('')}</div></div>`:''}
        <div class="model-footer">
            <div class="model-pricing ${getPricingClass(model)}">${getPricingText(model)}</div>
            <div class="model-links">
                ${model.website?`<a href="${model.website}" target="_blank" class="model-link">详情</a>`:''}
                ${model.apiEndpoint?`<a href="${model.apiEndpoint}" target="_blank" class="model-link">API</a>`:''}
            </div>
        </div>
    </article>`;
}

function renderModelCardList(model) {
    const capabilities = (model.capabilities||[]).slice(0,3);
    return `<article class="model-card model-card-list">
        <div class="model-avatar">${getInitials(model.name)}</div>
        <div class="model-info-main">
            <div class="model-title-row">
                <h3>${model.name||'未命名'}</h3>
                ${model.rating?`<div class="model-rating"><i class="fas fa-star"></i><span>${model.rating}</span></div>`:''}
            </div>
            <div class="company">${model.company||''}</div>
            ${capabilities.length?`<div class="capability-tags">${capabilities.map(c=>`<span class="capability-tag">${c}</span>`).join('')}</div>`:''}
        </div>
        <div class="model-meta-list">
            <span class="meta-text">${model.category||'-'}</span><span class="meta-divider">|</span>
            <span class="meta-text">${model.parameters||'-'}</span><span class="meta-divider">|</span>
            <span class="meta-text">${model.contextWindow||'-'}</span>
        </div>
        <div class="model-footer-list">
            <span class="model-pricing ${getPricingClass(model)}">${getPricingText(model)}</span>
            <div class="model-links">
                ${model.website?`<a href="${model.website}" target="_blank" class="model-link">详情</a>`:''}
                ${model.apiEndpoint?`<a href="${model.apiEndpoint}" target="_blank" class="model-link">API</a>`:''}
            </div>
        </div>
    </article>`;
}

function renderModelCard(model) {
    return currentView==='list' ? renderModelCardList(model) : renderModelCardGrid(model);
}

function getSelectedFilters() {
    const tasks = []; $$('input[name="task"]:checked').forEach(el => tasks.push(el.value));
    const companies = []; $$('input[name="company"]:checked').forEach(el => companies.push(el.value));
    const mainCategory = $('input[name="mainCategory"]:checked')?.value || 'all';
    return { mainCategory, tasks, companies };
}

function matchesMainCategory(model, category) {
    if (category==='all') return true;
    if (category==='llm') return model.category?.includes('语言') && !model.category?.includes('多模态');
    if (category==='multimodal') return model.category?.includes('多模态');
    if (category==='image') return model.category?.includes('图像');
    if (category==='video') return model.category?.includes('视频');
    if (category==='audio') return model.category?.includes('语音')||model.category?.includes('音频');
    if (category==='code') return model.category?.includes('代码');
    if (category==='embedding') return model.category?.includes('嵌入');
    return true;
}

function filterAndSortModels(models) {
    let filtered = [...models];
    const filters = getSelectedFilters();
    if (searchQuery) {
        const q = searchQuery.toLowerCase();
        filtered = filtered.filter(m => m.name.toLowerCase().includes(q)||m.company.toLowerCase().includes(q)||(m.capabilities&&m.capabilities.some(c=>c.toLowerCase().includes(q)))||(m.category&&m.category.toLowerCase().includes(q)));
    }
    filtered = filtered.filter(m => matchesMainCategory(m, filters.mainCategory));
    if (filters.tasks.length) {
        filtered = filtered.filter(m => {
            const caps = m.capabilities||[];
            return filters.tasks.some(task => {
                const kw = { 'text-generation':['文本','生成','写作'], 'code-generation':['代码','编程'], 'image-generation':['图像','图片'], 'speech-recognition':['语音','音频'], 'video-generation':['视频'], 'reasoning':['推理','逻辑'], 'multilingual':['多语言','翻译'] }[task]||[];
                return caps.some(c => kw.some(k => c.includes(k)));
            });
        });
    }
    if (filters.companies.length) filtered = filtered.filter(m => filters.companies.includes(m.company));
    switch (currentSort) {
        case 'rating': filtered.sort((a,b)=>(b.rating||0)-(a.rating||0)); break;
        case 'date': filtered.sort((a,b)=>new Date(b.releaseDate||'2000-01')-new Date(a.releaseDate||'2000-01')); break;
        case 'parameters': filtered.sort((a,b)=>{ const p=s=>{if(!s)return 0;const m=s.match(/(\d+(?:\.\d+)?)\s*(B|T|M)/);if(!m)return 0;return parseFloat(m[1])*{B:1,T:1000,M:0.001}[m[2]];}; return p(b.parameters)-p(a.parameters); }); break;
        default: filtered.sort((a,b)=>(b.featured?1:0)-(a.featured?1:0));
    }
    return filtered;
}

function loadModels() {
    const grid = $('#modelsGrid');
    const countEl = $('#modelCount');
    if (!grid) return;
    let models = Data.getModels();
    models = filterAndSortModels(models);
    if (countEl) countEl.textContent = models.length;
    grid.innerHTML = models.length ? models.map(renderModelCard).join('') : '<p style="color:var(--text-tertiary);text-align:center;padding:40px;width:100%">没有找到匹配的模型</p>';
}

function initSearch() {
    const input = $('#modelSearch');
    if (!input) return;
    let timer;
    const search = () => { searchQuery = input.value.trim(); loadModels(); };
    input.addEventListener('keyup', e => { if (e.key==='Enter') search(); });
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(search, 300); });
}

function initSort() {
    $('#sortBy')?.addEventListener('change', e => { currentSort = e.target.value; loadModels(); });
}

function initFilters() {
    $$('input[name="mainCategory"]').forEach(el => el.addEventListener('change', () => { $$('label.sidebar-item').forEach(l=>l.classList.remove('active')); el.parentElement.classList.add('active'); loadModels(); }));
    $$('input[name="task"],input[name="company"]').forEach(el => el.addEventListener('change', loadModels));
    $('.clear-filters-btn')?.addEventListener('click', () => {
        $$('input[type="checkbox"]').forEach(el => el.checked = false);
        const allRadio = $('input[name="mainCategory"][value="all"]');
        if (allRadio) { allRadio.checked = true; $$('label.sidebar-item').forEach(l=>l.classList.remove('active')); allRadio.parentElement.classList.add('active'); }
        const si = $('#modelSearch'); if (si) si.value = '';
        searchQuery = '';
        loadModels();
    });
}

function initViewToggle() {
    const grid = $('#modelsGrid');
    $$('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            $$('.view-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentView = btn.dataset.view;
            if (grid) grid.classList.toggle('list-view', currentView==='list');
            loadModels();
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileNav();
    initBackToTop();
    initSearch();
    initSort();
    initFilters();
    initViewToggle();
    loadModels();
});
