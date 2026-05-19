"""批量清理HTML文件中的内联back-to-top样式"""
import re
import os

# 需要处理的文件
html_dir = r"D:\AI_development\AI百事通\prototype"
files = [
    "tools.html", "models.html", "embodied.html", "chips.html",
    "frameworks.html", "datasets.html", "companies.html", "papers.html",
    "news.html", "policies.html", "resources.html", "categories.html",
    "login.html", "register.html", "profile.html"
]

# 要移除的内联样式块模式
style_pattern = re.compile(
    r'\s*<!-- (?:返回顶部按钮|回到顶部|Back to top)样式 -->\s*\n\s*<style>.*?</style>',
    re.DOTALL
)

# 更通用的模式（覆盖所有可能的注释）
style_pattern2 = re.compile(
    r'\n\s*<style>\s*\n\s*\.back-to-top \{.*?\}\s*\n\s*</style>',
    re.DOTALL
)

processed = 0
for fname in files:
    fpath = os.path.join(html_dir, fname)
    if not os.path.exists(fpath):
        print(f"SKIP (not found): {fname}")
        continue
    
    with open(fpath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    original = content
    
    # 移除内联style块（只移除包含.back-to-top的style块）
    content = style_pattern.sub('', content)
    content = style_pattern2.sub('', content)
    
    # 同时移除注释行（如果单独存在）
    content = re.sub(r'\n\s*<!-- (?:返回顶部按钮|回到顶部)样式 -->\s*\n', '\n', content)
    
    if content != original:
        with open(fpath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Cleaned: {fname}")
        processed += 1
    else:
        print(f"No change: {fname}")

print(f"\nTotal processed: {processed}")
