const NavigationComponent = {
    domUtils: null,
    navigationData: null,
    contentService: null,
    
    activeId: null,
    
    init: function(domUtils, navigationData, contentService) {
        this.domUtils = domUtils;
        this.navigationData = navigationData;
        this.contentService = contentService;
        this.activeId = 'ch1';
    },
    
    render: function(container) {
        const html = this.renderNavTree();
        
        if (typeof container === 'string') {
            container = this.domUtils.$(container);
        }
        
        this.domUtils.html(container, html);
        this.bindEvents(container);
        
        // TOC 滚动高亮监听
        let tocScrollTimer;
        window.addEventListener('scroll', () => {
            clearTimeout(tocScrollTimer);
            tocScrollTimer = setTimeout(() => {
                this.contentService.updateTOCActive();
            }, 100);
        }, { passive: true });
    },
    
    renderNavTree: function() {
        let html = '';
        
        html += '<div class="nav-section-label">知识体系</div>';
        
        html += '<ul class="nav-tree">';
        
        this.navigationData.chapters.forEach((chapter, index) => {
            const isActive = index === 0;
            html += this.renderChapter(chapter, isActive);
        });
        
        html += '</ul>';
        
        return html;
    },
    
    renderChapter: function(chapter, isActive) {
        const activeClass = isActive ? 'active' : '';
        
        let html = `
            <li class="nav-chapter">
                <button class="nav-chapter-header ${activeClass}" 
                        data-level="chapter" 
                        data-id="${chapter.id}">
                    <svg class="expand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="9 18 15 12 9 6"/>
                    </svg>
                    <svg class="file-icon" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14 2 14 8 20 8"/>
                        <line x1="16" y1="13" x2="8" y2="13"/>
                        <line x1="16" y1="17" x2="8" y2="17"/>
                        <polyline points="10 9 9 9 8 9"/>
                    </svg>
                    <span>${chapter.title}</span>
                </button>
                <ul class="nav-subchapters ${activeClass}" data-parent="${chapter.id}">
        `;
        
        chapter.subchapters.forEach((subchapter) => {
            html += this.renderSubchapter(subchapter);
        });
        
        html += `
                </ul>
            </li>
        `;
        
        return html;
    },
    
    renderSubchapter: function(subchapter) {
        let html = `
            <li class="nav-subchapter-group">
                <button class="nav-subchapter-header" 
                        data-level="section" 
                        data-id="${subchapter.id}">
                    <svg class="expand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="9 18 15 12 9 6"/>
                    </svg>
                    <span>${subchapter.title}</span>
                </button>
                <ul class="nav-items" data-parent="${subchapter.id}">
        `;
        
        if (subchapter.items && subchapter.items.length > 0) {
            subchapter.items.forEach((item) => {
                html += `
                    <li class="nav-item" data-level="item" data-id="${item.id}">
                        <span>${item.title}</span>
                    </li>
                `;
            });
        }
        
        html += `
                </ul>
            </li>
        `;
        
        return html;
    },
    
    bindEvents: function(container) {
        const that = this;
        
        this.domUtils.delegate(container, '.nav-chapter-header', 'click', function(e, target) {
            e.preventDefault();
            that.handleChapterClick(target);
        });
        
        this.domUtils.delegate(container, '.nav-subchapter-header', 'click', function(e, target) {
            e.preventDefault();
            that.handleSectionClick(target);
        });
        
        this.domUtils.delegate(container, '.nav-item', 'click', function(e, target) {
            e.preventDefault();
            e.stopPropagation();
            that.handleItemClick(target);
        });
        
        const navHome = this.domUtils.$('.nav-home');
        if (navHome) {
            navHome.addEventListener('click', function(e) {
                e.preventDefault();
                that.handleHomeClick();
            });
        }
    },
    
    handleChapterClick: function(element) {
        const chapterId = this.domUtils.data(element, 'id');
        
        this.domUtils.removeAllClasses('.nav-chapter-header', 'active');
        this.domUtils.removeAllClasses('.nav-subchapter-header', 'active');
        this.domUtils.removeAllClasses('.nav-item', 'active');
        this.domUtils.removeAllClasses('.nav-home', 'active');
        
        element.classList.add('active');
        
        const subchapters = element.nextElementSibling;
        if (subchapters) {
            subchapters.classList.toggle('active');
        }
        
        this.activeId = chapterId;
        this.updateContent(chapterId);
    },
    
    handleSectionClick: function(element) {
        const sectionId = this.domUtils.data(element, 'id');
        
        this.domUtils.removeAllClasses('.nav-chapter-header', 'active');
        this.domUtils.removeAllClasses('.nav-subchapter-header', 'active');
        this.domUtils.removeAllClasses('.nav-item', 'active');
        this.domUtils.removeAllClasses('.nav-home', 'active');
        
        element.classList.add('active');
        
        const items = element.nextElementSibling;
        if (items) {
            items.classList.toggle('active');
        }
        
        const parentChapter = element.closest('.nav-chapter');
        if (parentChapter) {
            const parentHeader = parentChapter.querySelector('.nav-chapter-header');
            const parentSubchapters = parentChapter.querySelector('.nav-subchapters');
            
            if (parentHeader) parentHeader.classList.add('active');
            if (parentSubchapters) parentSubchapters.classList.add('active');
        }
        
        this.activeId = sectionId;
        this.updateContent(sectionId);
    },
    
    handleItemClick: function(element) {
        const itemId = this.domUtils.data(element, 'id');
        
        this.domUtils.removeAllClasses('.nav-chapter-header', 'active');
        this.domUtils.removeAllClasses('.nav-subchapter-header', 'active');
        this.domUtils.removeAllClasses('.nav-item', 'active');
        this.domUtils.removeAllClasses('.nav-home', 'active');
        
        element.classList.add('active');
        
        const parentSection = element.closest('.nav-subchapter-group');
        if (parentSection) {
            const parentHeader = parentSection.querySelector('.nav-subchapter-header');
            const parentItems = parentSection.querySelector('.nav-items');
            
            if (parentHeader) parentHeader.classList.add('active');
            if (parentItems) parentItems.classList.add('active');
        }
        
        const parentChapter = element.closest('.nav-chapter');
        if (parentChapter) {
            const parentHeader = parentChapter.querySelector('.nav-chapter-header');
            const parentSubchapters = parentChapter.querySelector('.nav-subchapters');
            
            if (parentHeader) parentHeader.classList.add('active');
            if (parentSubchapters) parentSubchapters.classList.add('active');
        }
        
        this.activeId = itemId;
        this.updateContent(itemId);
    },
    
    handleHomeClick: function() {
        this.domUtils.removeAllClasses('.nav-chapter-header', 'active');
        this.domUtils.removeAllClasses('.nav-subchapter-header', 'active');
        this.domUtils.removeAllClasses('.nav-item', 'active');
        
        const navHome = this.domUtils.$('.nav-home');
        if (navHome) navHome.classList.add('active');
        
        this.activeId = 'home';
        this.updateContent('home');
    },
    
    _flatList: null,
    _buildFlatList: function() {
        if (this._flatList) return this._flatList;
        const list = [];
        if (this.navigationData && this.navigationData.chapters) {
            this.navigationData.chapters.forEach(ch => {
                ch.subchapters.forEach(sc => {
                    sc.items.forEach(item => {
                        list.push({ id: item.id, title: item.title });
                    });
                });
            });
        }
        this._flatList = list;
        return list;
    },
    
    _getPrevNext: function(id) {
        const list = this._buildFlatList();
        const idx = list.findIndex(item => item.id === id);
        return {
            prev: idx > 0 ? list[idx - 1] : null,
            next: idx < list.length - 1 ? list[idx + 1] : null
        };
    },
    
    _renderPageNav: function(prevNext) {
        let html = '<div class="page-nav">';
        if (prevNext.prev) {
            html += `<a href="javascript:void(0)" class="prev" data-nav-id="${prevNext.prev.id}">
                <span class="nav-label">上一页</span>
                <span class="nav-title">${prevNext.prev.title}</span>
            </a>`;
        } else {
            html += '<span></span>';
        }
        if (prevNext.next) {
            html += `<a href="javascript:void(0)" class="next" data-nav-id="${prevNext.next.id}">
                <span class="nav-label">下一页</span>
                <span class="nav-title">${prevNext.next.title}</span>
            </a>`;
        }
        html += '</div>';
        return html;
    },
    
    updateContent: function(id) {
        const contentData = this.contentService.getContent(id);
        const contentDetail = this.domUtils.$('#contentDetail');
        
        if (contentDetail && contentData) {
            let renderedHtml = this.contentService.renderContentDetail(contentData);
            
            // 添加翻页导航
            const prevNext = this._getPrevNext(id);
            renderedHtml += this._renderPageNav(prevNext);
            
            this.domUtils.html(contentDetail, renderedHtml);
            
            const contentTitle = this.domUtils.$('#contentTitle');
            const contentDesc = this.domUtils.$('#contentDesc');
            if (contentTitle) contentTitle.textContent = contentData.title;
            if (contentDesc) contentDesc.textContent = contentData.readTime ? '阅读时间：' + contentData.readTime : '';
            
            // 生成右侧 TOC
            const tocNav = this.domUtils.$('#tocNav');
            if (tocNav) {
                const tocHTML = this.contentService.generateTOC(contentData.content);
                this.domUtils.html(tocNav, tocHTML || '<span style="color:var(--text-tertiary);font-size:var(--text-xs)">无子标题</span>');
            }
            
            // 绑定翻页事件
            const that = this;
            setTimeout(() => {
                contentDetail.querySelectorAll('.page-nav a').forEach(link => {
                    link.addEventListener('click', function(e) {
                        e.preventDefault();
                        const navId = this.dataset.navId;
                        if (navId) that.setActiveById(navId);
                    });
                });
            }, 0);
            
            // 滚动到顶部
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    },
    
    setActiveById: function(id) {
        const element = this.domUtils.$(`[data-id="${id}"]`);
        if (element) {
            const level = this.domUtils.data(element, 'level');
            if (level === 'chapter') {
                this.handleChapterClick(element);
            } else if (level === 'section') {
                this.handleSectionClick(element);
            } else if (level === 'item') {
                this.handleItemClick(element);
            }
        }
    }
};
