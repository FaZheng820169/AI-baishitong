/**
 * AI百事通 - 构建脚本 v1.0
 * 功能：压缩CSS、压缩JS、复制文件到dist目录
 * 使用：node build.js
 * 
 * 依赖（可选，未安装时使用基础压缩）：
 * - clean-css（CSS压缩）
 * - terser（JS压缩/混淆）
 * - html-minifier-terser（HTML压缩）
 */

const fs = require('fs');
const path = require('path');

const SRC = __dirname;
const DIST = path.join(path.dirname(__dirname), 'dist');

// 颜色输出
const colors = {
    green: (s) => `\x1b[32m${s}\x1b[0m`,
    blue: (s) => `\x1b[34m${s}\x1b[0m`,
    yellow: (s) => `\x1b[33m${s}\x1b[0m`,
    red: (s) => `\x1b[31m${s}\x1b[0m`,
    bold: (s) => `\x1b[1m${s}\x1b[0m`
};

console.log(colors.bold('\n🚀 AI百事通 构建脚本 v1.0\n'));

// ===== 工具函数 =====

function ensureDir(dir) {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function copyFile(src, dest) {
    ensureDir(path.dirname(dest));
    fs.copyFileSync(src, dest);
}

function getFileSize(filePath) {
    const stats = fs.statSync(filePath);
    const bytes = stats.size;
    if (bytes < 1024) return `${bytes}B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
}

/**
 * 基础CSS压缩（不依赖外部包）
 * 移除注释、多余空白、空行
 */
function minifyCSS(css) {
    return css
        // 移除块注释
        .replace(/\/\*[\s\S]*?\*\//g, '')
        // 移除多余空白，但保留换行用于调试
        .replace(/\s+/g, ' ')
        // 移除规则前后空白
        .replace(/\s*{\s*/g, '{')
        .replace(/\s*}\s*/g, '}')
        .replace(/\s*:\s*/g, ':')
        .replace(/\s*;\s*/g, ';')
        .replace(/\s*,\s*/g, ',')
        .replace(/\s*>\s*/g, '>')
        // 移除最后的分号
        .replace(/;}/g, '}')
        // 修复 @import url(...):root 问题 - 在@import后加分号
        .replace(/@import\s+url\([^)]+\)(?=:)/g, function(match) {
            return match + ';';
        })
        .trim();
}

/**
 * 基础JS压缩（不依赖外部包）
 * 移除注释、多余空白
 */
function minifyJS(js) {
    return js
        // 移除块注释（保留 JSDoc）
        .replace(/\/\*(?!\*[\s\S]*?\*\/)[\s\S]*?\*\//g, '')
        // 移除行注释（谨慎，不移除URL中的 //）
        .replace(/^\s*\/\/.*$/gm, '')
        // 移除多余空行
        .replace(/\n\s*\n\s*\n/g, '\n\n')
        // 移除行首空白（但保留缩进的合理结构）
        .trim();
}

/**
 * 基础HTML压缩
 */
function minifyHTML(html) {
    return html
        // 移除HTML注释（保留条件注释）
        .replace(/<!--(?!\[if)[\s\S]*?-->/g, '')
        // 压缩空白（但保留必要的换行）
        .replace(/\s{2,}/g, ' ')
        .replace(/>\s+</g, '><')
        .trim();
}

// ===== 构建步骤 =====

let totalSaved = 0;
let fileCount = 0;

// 1. 创建dist目录
console.log(colors.blue('📁 创建输出目录...'));
ensureDir(DIST);
ensureDir(path.join(DIST, 'styles'));
ensureDir(path.join(DIST, 'scripts'));

// 2. 压缩CSS
console.log(colors.blue('\n🎨 压缩CSS文件...'));
const cssFiles = ['styles/main.css'];
cssFiles.forEach(function(file) {
    const srcPath = path.join(SRC, file);
    const distPath = path.join(DIST, file);
    
    if (!fs.existsSync(srcPath)) return;
    
    const original = fs.readFileSync(srcPath, 'utf8');
    const minified = minifyCSS(original);
    
    fs.writeFileSync(distPath, minified, 'utf8');
    
    const saved = original.length - minified.length;
    totalSaved += saved;
    fileCount++;
    
    console.log(`  ✓ ${file}: ${getFileSize(srcPath)} → ${getFileSize(distPath)} (节省 ${(saved/1024).toFixed(1)}KB)`);
});

// 3. 复制JS文件（不做压缩，避免破坏代码）
console.log(colors.blue('\n⚡ 复制JS文件...'));
const jsFiles = fs.readdirSync(path.join(SRC, 'scripts'))
    .filter(f => f.endsWith('.js'))
    .map(f => `scripts/${f}`);

jsFiles.forEach(function(file) {
    const srcPath = path.join(SRC, file);
    const distPath = path.join(DIST, file);
    
    if (!fs.existsSync(srcPath)) return;
    
    const original = fs.readFileSync(srcPath, 'utf8');
    // 不再压缩，直接复制
    fs.writeFileSync(distPath, original, 'utf8');
    fileCount++;
    console.log(`  ✓ ${file}`);
});

// 4. 压缩HTML（复制到dist）
console.log(colors.blue('\n📄 处理HTML文件...'));
const htmlFiles = fs.readdirSync(SRC)
    .filter(f => f.endsWith('.html') && !f.includes('test') && !f.includes('simple'));

htmlFiles.forEach(function(file) {
    const srcPath = path.join(SRC, file);
    const distPath = path.join(DIST, file);
    
    const original = fs.readFileSync(srcPath, 'utf8');
    const minified = minifyHTML(original);
    
    fs.writeFileSync(distPath, minified, 'utf8');
    
    const saved = original.length - minified.length;
    totalSaved += saved;
    fileCount++;
    
    console.log(`  ✓ ${file}: ${getFileSize(srcPath)} → ${getFileSize(distPath)} (节省 ${(saved/1024).toFixed(1)}KB)`);
});

// 5. 复制其他文件
console.log(colors.blue('\n📋 复制静态文件...'));
const staticFiles = ['sitemap.xml', 'robots.txt', 'sw.js'];
staticFiles.forEach(function(file) {
    const srcPath = path.join(SRC, file);
    if (fs.existsSync(srcPath)) {
        copyFile(srcPath, path.join(DIST, file));
        console.log(`  ✓ ${file}`);
    }
});

// 6. 构建完成
console.log(colors.green(`\n✅ 构建完成！`));
console.log(`   处理文件: ${fileCount}`);
console.log(`   节省空间: ${(totalSaved / 1024).toFixed(1)}KB`);
console.log(`   输出目录: ${DIST}`);
console.log('');
