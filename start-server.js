/**
 * 稳定启动本地服务器
 * 华为软件工程标准：稳定性、自动化
 */

const { exec } = require('child_process');
const net = require('net');

const PORT = 9000;
const DIR = 'D:/AI_development/AI百事通/prototype';

// 检查端口是否被占用
function checkPort(port) {
    return new Promise((resolve, reject) => {
        const server = net.createServer();
        server.unref();
        server.on('error', reject);
        server.listen(port, () => {
            server.close(() => resolve(true));
        });
    });
}

// 启动服务器
async function startServer() {
    try {
        // 检查端口
        try {
            await checkPort(PORT);
            console.log(`✅ 端口 ${PORT} 可用`);
        } catch (e) {
            console.log(`⚠️  端口 ${PORT} 已被占用，尝试关闭...`);
            // 在实际环境中，这里应该关闭占用端口的进程
        }
        
        // 启动服务器
        console.log(`📡️  启动服务器在端口 ${PORT}...`);
        const server = exec(`cd ${DIR} && python -m http.server ${PORT}`);
        
        server.stdout.on('data', data => {
            console.log(`服务器输出: ${data}`);
        });
        
        server.stderr.on('data', data => {
            console.error(`服务器错误: ${data}`);
        });
        
        // 等待服务器启动
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // 测试服务器
        const http = require('http');
        http.get(`http://localhost:${PORT}/index.html`, (res) => {
            if (res.statusCode === 200) {
                console.log(`✅ 服务器启动成功！`);
                console.log(`🌐 访问地址: <ADDRESS_REMOVED>`);
            } else {
                console.log(`❌ 服务器启动失败: HTTP ${res.statusCode}`);
            }
        }).on('error', (err) => {
            console.log(`❌ 服务器连接失败: ${err.message}`);
        });
        
    } catch (error) {
        console.error('❌ 启动服务器时出错:', error.message);
    }
}

// 主函数
(async () => {
    console.log('=== 启动本地服务器 ===\n');
    await startServer();
})();
