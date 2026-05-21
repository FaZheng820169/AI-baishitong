const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const port = 3000;
const rootDir = __dirname;

const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.eot': 'application/vnd.ms-fontobject',
    '.otf': 'font/otf'
};

function getMimeType(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    return mimeTypes[ext] || 'application/octet-stream';
}

const server = http.createServer((req, res) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    
    try {
        const parsedUrl = url.parse(req.url);
        let pathname = decodeURIComponent(parsedUrl.pathname);
        
        if (pathname.includes('..')) {
            console.log(`[${timestamp}] 🔒 拒绝访问: 路径遍历攻击`);
            res.statusCode = 403;
            res.end('Forbidden');
            return;
        }
        
        pathname = path.join(rootDir, pathname);
        
        if (pathname.endsWith('/')) {
            pathname += 'index.html';
        }
        
        console.log(`[${timestamp}] 📂 尝试读取: ${pathname}`);
        
        fs.stat(pathname, (statErr, stats) => {
            if (statErr) {
                console.log(`[${timestamp}] ❌ 文件不存在: ${pathname}`);
                res.statusCode = 404;
                res.setHeader('Content-Type', 'text/html');
                res.end('<h1>404 Not Found</h1>');
                return;
            }
            
            if (stats.isDirectory()) {
                pathname = path.join(pathname, 'index.html');
            }
            
            fs.readFile(pathname, (readErr, data) => {
                if (readErr) {
                    console.log(`[${timestamp}] ❌ 读取失败: ${readErr.message}`);
                    res.statusCode = 500;
                    res.setHeader('Content-Type', 'text/html');
                    res.end(`<h1>500 Error: ${readErr.message}</h1>`);
                    return;
                }
                
                const mimeType = getMimeType(pathname);
                res.setHeader('Content-Type', mimeType);
                res.setHeader('Content-Length', data.length);
                res.end(data);
                console.log(`[${timestamp}] ✅ 成功: ${pathname} (${data.length} bytes)`);
            });
        });
    } catch (e) {
        console.log(`[${timestamp}] 💥 异常: ${e.message}`);
        res.statusCode = 500;
        res.end('Internal Server Error');
    }
});

server.listen(port, () => {
    console.log(`✅ 服务器启动成功`);
    console.log(`📍 地址: http://localhost:${port}/`);
    console.log(`📁 目录: ${rootDir}`);
    console.log('-----------------------------------');
});

server.on('error', (err) => {
    console.error(`❌ 服务器错误: ${err.message}`);
    process.exit(1);
});
