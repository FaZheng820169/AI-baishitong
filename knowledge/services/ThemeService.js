// 知识模块 - 主题服务
// 处理深色/浅色模式的切换、存储逻辑

const ThemeService = {
    STORAGE_KEY: 'aiTheme',
    
    getTheme: function() {
        try {
            const stored = localStorage.getItem(this.STORAGE_KEY);
            if (stored) {
                return stored;
            }
        } catch (e) {
            console.warn('Could not access localStorage', e);
        }
        
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        
        return 'light';
    },
    
    setTheme: function(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        try {
            localStorage.setItem(this.STORAGE_KEY, theme);
        } catch (e) {
            console.warn('Could not save to localStorage', e);
        }
    },
    
    toggleTheme: function() {
        const current = this.getTheme();
        const next = current === 'light' ? 'dark' : 'light';
        this.setTheme(next);
        return next;
    },
    
    applyTheme: function() {
        const theme = this.getTheme();
        this.setTheme(theme);
        return theme;
    },
    
    init: function(toggleButton) {
        this.applyTheme();
        
        if (toggleButton) {
            const btn = typeof toggleButton === 'string' 
                ? document.querySelector(toggleButton) 
                : toggleButton;
                
            if (btn) {
                btn.addEventListener('click', () => {
                    this.toggleTheme();
                });
            }
        }
        
        // 监听系统主题变化（可选）
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                if (!localStorage.getItem(this.STORAGE_KEY)) {
                    this.setTheme(e.matches ? 'dark' : 'light');
                }
            });
        }
    }
};
