/**
 * 简单的Node.js HTTP服务器
 * 华为软件工程标准：可靠性、跨平台兼容性
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const port = 8000;
const rootDir = __dirname;

// MIME类型映射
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
    try {
        const parsedUrl = url.parse(req.url);
        let pathname = path.join(rootDir, parsedUrl.pathname);
        
        // 默认文件
        if (pathname.endsWith('/')) {
            pathname += 'index.html';
        }
        
        // 读取文件
        fs.readFile(pathname, (err, data) => {
            if (err) {
                if (err.code === 'ENOENT') {
                    res.statusCode = 404;
                    res.setHeader('Content-Type', 'text/html');
                    res.end('<h1>404 Not Found</h1>', 'utf8');
                    console.log(`[Server] 404: ${pathname}`);
                } else {
                    res.statusCode = 500;
                    res.setHeader('Content-Type', 'text/html');
                    res.end('<h1>500 Internal Server Error</h1>', 'utf8');
                    console.error(`[Server] 500: ${pathname}`, err);
                }
            } else {
                const mimeType = getMimeType(pathname);
                res.setHeader('Content-Type', mimeType);
                res.end(data, 'utf8');
                console.log(`[Server] 200: ${pathname}`);
            }
        });
    } catch (e) {
        console.error('[Server] Error:', e);
        res.statusCode = 500;
        res.end('Internal Server Error', 'utf8');
    }
});

server.listen(port, () => {
    console.log(`✅ 服务器运行在 http://localhost:${port}/`);
    console.log(`📁 服务目录: ${rootDir}`);
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`❌ 端口 ${port} 已被占用，请更换端口或停止现有服务`);
    } else {
        console.error('❌ 服务器错误:', err);
    }
    process.exit(1);
});

// 优雅退出
process.on('SIGINT', () => {
    console.log('\n🛑 正在关闭服务器...');
    server.close(() => {
        console.log('✅ 服务器已关闭');
        process.exit(0);
    });
});
