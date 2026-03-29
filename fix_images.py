import os
import glob
import re

base_dir = "/Users/seb/Downloads/airdome.com/inflatabletents"
html_files = glob.glob(os.path.join(base_dir, "**/*.html"), recursive=True)

def fix_url(match):
    url = match.group(0)
    url = url.replace("Inflatable TentsEU", "AirdomeEU")
    url = url.replace("Inflatable Tents", "Airdomes")
    url = url.replace("Inflatable Tent®", "Airdome®")
    url = url.replace("Inflatable Tent", "Airdome")
    return url

modified_count = 0
for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content
    # Handle both normal and escaped slashes wp-content\/uploads\/
    pattern = r'(wp-content(?:/|\\/)uploads(?:/|\\/)[^"\'<>]*?\.(?:jpg|jpeg|png|gif|svg|pdf|mp4|webm|webp|JPG|PNG|JPEG))'
    content = re.sub(pattern, fix_url, content)
    
    if content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        modified_count += 1

print(f"Fixed image paths in {modified_count} out of {len(html_files)} HTML files.")
