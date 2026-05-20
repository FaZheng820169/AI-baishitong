/**
 * AI百事通 - Service Worker v1.0
 * 缓存策略：Cache First (静态资源) + Network First (HTML)
 */

const CACHE_NAME = 'ai-baisitong-v6.0';
const STATIC_CACHE = 'ai-baisitong-static-v6.0';
const DATA_CACHE = 'ai-baisitong-data-v6.0';

// 预缓存的核心资源
const CORE_ASSETS = [
    './',
    './index.html',
    './styles/main.css',
    './scripts/app.js',
    './scripts/ui-utils.js',
    // 数据库文件
    './scripts/db-tools.js',
    './scripts/db-models.js',
    './scripts/db-news.js',
    './scripts/db-companies.js',
    './scripts/db-papers.js',
    './scripts/db-resources.js',
];

// 预缓存的页面
const PAGE_ASSETS = [
    './tools.html',
    './models.html',
    './news.html',
    './papers.html',
    './companies.html',
    './resources.html',
];

// ===== 安装事件 - 预缓存核心资源 =====
self.addEventListener('install', function(event) {
    console.log('[SW] Installing Service Worker v6.0');
    
    event.waitUntil(
        caches.open(STATIC_CACHE)
            .then(function(cache) {
                console.log('[SW] Pre-caching core assets');
                return cache.addAll(CORE_ASSETS);
            })
            .then(function() {
                return self.skipWaiting();
            })
            .catch(function(err) {
                console.warn('[SW] Pre-cache failed:', err);
            })
    );
});

// ===== 激活事件 - 清理旧缓存 =====
self.addEventListener('activate', function(event) {
    console.log('[SW] Activating Service Worker v6.0');
    
    const currentCaches = [CACHE_NAME, STATIC_CACHE, DATA_CACHE];
    
    event.waitUntil(
        caches.keys()
            .then(function(cacheNames) {
                return Promise.all(
                    cacheNames
                        .filter(function(name) {
                            return !currentCaches.includes(name);
                        })
                        .map(function(name) {
                            console.log('[SW] Deleting old cache:', name);
                            return caches.delete(name);
                        })
                );
            })
            .then(function() {
                return self.clients.claim();
            })
    );
});

// ===== 拦截请求 =====
self.addEventListener('fetch', function(event) {
    const url = new URL(event.request.url);
    
    // 只处理同源请求
    if (url.origin !== self.location.origin) {
        return;
    }
    
    // HTML页面：Network First（保证内容最新）
    if (event.request.headers.get('accept') && 
        event.request.headers.get('accept').includes('text/html')) {
        event.respondWith(networkFirst(event.request));
        return;
    }
    
    // CSS、JS、图片：Cache First（提升性能）
    if (/\.(css|js|png|jpg|jpeg|gif|svg|ico|woff|woff2)$/.test(url.pathname)) {
        event.respondWith(cacheFirst(event.request));
        return;
    }
    
    // 其他请求：Stale While Revalidate
    event.respondWith(staleWhileRevalidate(event.request));
});

/**
 * Network First 策略
 * 优先从网络获取，失败时从缓存返回
 */
function networkFirst(request) {
    return fetch(request)
        .then(function(response) {
            if (response && response.status === 200) {
                const cloned = response.clone();
                caches.open(CACHE_NAME).then(function(cache) {
                    cache.put(request, cloned);
                });
            }
            return response;
        })
        .catch(function() {
            return caches.match(request)
                .then(function(cached) {
                    if (cached) {
                        return cached;
                    }
                    // 返回友好的离线页面
                    return caches.match('./index.html').then(function(fallback) {
                        return fallback || new Response(getOfflineHTML(), {
                            status: 200,
                            headers: { 'Content-Type': 'text/html; charset=utf-8' }
                        });
                    });
                });
        });
}

/**
 * 生成离线HTML页面
 */
function getOfflineHTML() {
    return '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>网络不可用 - AI百事通</title><style>*{margin:0;padding:0;box-sizing:border-box}body{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#fff;padding:20px;text-align:center}h1{font-size:2.5rem;margin-bottom:1rem}.offline-icon{font-size:5rem;margin-bottom:1rem;opacity:.9}.tips{background:rgba(255,255,255,.15);border-radius:16px;padding:24px 32px;max-width:400px;margin-top:2rem}.tips h2{font-size:1.1rem;margin-bottom:12px;opacity:.9}.tips ul{list-style:none;text-align:left;font-size:.95rem;line-height:1.8;opacity:.85}.tips li:before{content:"→ ";opacity:.7}.btn{display:inline-block;margin-top:1.5rem;padding:12px 28px;background:#fff;color:#667eea;border:none;border-radius:50px;font-weight:600;cursor:pointer;text-decoration:none;transition:transform .2s,box-shadow .2s}.btn:hover{transform:translateY(-2px);box-shadow:0 8px 25px rgba(0,0,0,.2)}footer{margin-top:auto;padding:1rem;font-size:.85rem;opacity:.7}</style></head><body><div class="offline-icon">📡</div><h1>网络不可用</h1><p style="opacity:.9;font-size:1.1rem">当前无法连接到服务器，请检查网络连接</p><div class="tips"><h2>💡 您可以尝试</h2><ul><li>检查Wi-Fi或移动数据是否开启</li><li>稍后再试，服务器可能正忙</li><li>如果您已加载过页面，缓存版本仍可查看</li></ul></div><button class="btn" onclick="location.reload()">🔄 重新加载</button><footer>AI百事通 · 智能工具导航</footer></body></html>';
}

/**
 * Cache First 策略
 * 优先从缓存获取，缓存未命中时从网络获取
 */
function cacheFirst(request) {
    return caches.match(request)
        .then(function(cached) {
            if (cached) {
                return cached;
            }
            return fetch(request)
                .then(function(response) {
                    if (response && response.status === 200) {
                        const cloned = response.clone();
                        caches.open(STATIC_CACHE).then(function(cache) {
                            cache.put(request, cloned);
                        });
                    }
                    return response;
                })
                .catch(function() {
                    return new Response('', { status: 404 });
                });
        });
}

/**
 * Stale While Revalidate 策略
 * 立即返回缓存（如果有），同时在后台更新缓存
 */
function staleWhileRevalidate(request) {
    return caches.open(CACHE_NAME)
        .then(function(cache) {
            return cache.match(request)
                .then(function(cached) {
                    const networkFetch = fetch(request)
                        .then(function(response) {
                            if (response && response.status === 200) {
                                cache.put(request, response.clone());
                            }
                            return response;
                        })
                        .catch(function() {
                            return cached;
                        });
                    
                    return cached || networkFetch;
                });
        });
}

// ===== 消息处理 =====
self.addEventListener('message', function(event) {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
    
    if (event.data && event.data.type === 'CLEAR_CACHE') {
        caches.keys().then(function(cacheNames) {
            return Promise.all(cacheNames.map(function(name) {
                return caches.delete(name);
            }));
        }).then(function() {
            event.source.postMessage({ type: 'CACHE_CLEARED' });
        });
    }
});
