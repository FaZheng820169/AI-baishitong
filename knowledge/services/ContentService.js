// 知识模块 - 内容服务
// 处理内容数据的获取、渲染逻辑 + TOC 生成

const ContentService = {
    knowledgeData: null,
    
    init: function(data) {
        this.knowledgeData = data;
    },
    
    getContent: function(id) {
        if (!this.knowledgeData) {
            console.warn('ContentService not initialized');
            return null;
        }
        if (this.knowledgeData[id]) {
            return this.knowledgeData[id];
        }
        // Return a placeholder for missing content
        return {
            title: this._lookupTitle(id) || '内容建设中',
            subtitle: '',
            difficulty: '',
            readTime: '',
            tags: [],
            content: this._buildPlaceholder(id)
        };
    },
    
    _titleCache: null,
    _lookupTitle: function(id) {
        if (!this._titleCache && window.NavigationData) {
            this._titleCache = {};
            const walk = (items) => {
                items.forEach(item => {
                    if (item.id) this._titleCache[item.id] = item.title;
                    if (item.items) walk(item.items);
                    if (item.subchapters) item.subchapters.forEach(sc => {
                        if (sc.id) this._titleCache[sc.id] = sc.title;
                        if (sc.items) walk(sc.items);
                    });
                });
            };
            walk(window.NavigationData.chapters || []);
        }
        return this._titleCache ? this._titleCache[id] : null;
    },
    
    _buildPlaceholder: function(id) {
        const title = this._lookupTitle(id) || id;
        return `
            <div class="admonition info">
                <div class="admonition-icon"><i class="fas fa-info-circle"></i></div>
                <div class="admonition-content">
                    <strong>内容建设中</strong>
                    <p>「${title}」章节正在编写中，即将上线。请先浏览其他已完成的章节。</p>
                </div>
            </div>
        `;
    },
    
    getDifficultyText: function(difficulty) {
        switch(difficulty) {
            case 'intro': return '入门';
            case 'intermediate': return '中级';
            case 'advanced': return '高级';
            default: return '';
        }
    },
    
    // 从内容 HTML 中提取标题，生成 TOC
    generateTOC: function(contentHTML) {
        if (!contentHTML) return '';
        const headingRegex = /<(h[23])[^>]*>(.*?)<\/\1>/gi;
        const headings = [];
        let match;
        let counter = 0;
        while ((match = headingRegex.exec(contentHTML)) !== null) {
            const level = match[1];
            const text = match[2].replace(/<[^>]*>/g, '').trim();
            if (!text) continue;
            const id = 'toc-' + (++counter);
            headings.push({ level, text, id });
        }
        if (headings.length === 0) return '';
        return headings.map(h => 
            `<a href="#${h.id}" class="toc-link ${h.level === 'h3' ? 'toc-h3' : ''}" data-toc="${h.id}">${h.text}</a>`
        ).join('');
    },
    
    // 给内容中的标题加上 anchor ID
    addHeadingAnchors: function(html) {
        if (!html) return html;
        let counter = 0;
        return html.replace(/<(h[23])([^>]*)>(.*?)<\/\1>/gi, (match, tag, attrs, text) => {
            counter++;
            return `<${tag}${attrs} id="toc-${counter}">${text}</${tag}>`;
        });
    },
    
    // 更新 TOC 高亮（根据滚动位置）
    updateTOCActive: function() {
        const tocLinks = document.querySelectorAll('.toc-link');
        if (tocLinks.length === 0) return;
        const headings = [];
        tocLinks.forEach(link => {
            const el = document.getElementById(link.dataset.toc);
            if (el) headings.push({ el, link });
        });
        if (headings.length === 0) return;
        let current = headings[0].link;
        const scrollTop = window.scrollY + 100;
        for (const h of headings) {
            if (h.el.offsetTop <= scrollTop) current = h.link;
        }
        tocLinks.forEach(l => l.classList.remove('active'));
        if (current) current.classList.add('active');
    },
    
    renderContentDetail: function(contentData) {
        const difficultyText = this.getDifficultyText(contentData.difficulty);
        const metaLine = [
            difficultyText ? `<span>${difficultyText}</span>` : '',
            contentData.readTime ? `<span>${contentData.readTime}</span>` : ''
        ].filter(Boolean).join(' · ');
        
        const tagsHtml = contentData.tags && contentData.tags.length 
            ? `<div class="detail-tags">${contentData.tags.map(tag => `<span class="detail-tag">${tag}</span>`).join('')}</div>`
            : '';
        
        const contentWithAnchors = this.addHeadingAnchors(contentData.content);
        
        return `
            <div class="detail-meta-line">${metaLine}</div>
            <div class="detail-body">
                ${contentWithAnchors}
            </div>
            ${tagsHtml}
        `;
    },
    
    renderChapterTitle: function(title) {
        return title;
    }
};
