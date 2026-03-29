import os
import re

def process_html_safely(html_content):
    parts = re.split(r'(<[^>]+>)', html_content)
    for i, part in enumerate(parts):
        if not part.startswith('<'):
            # Text node: Safe to replace
            part = part.replace("Airdomes", "Inflatable Tents")
            part = part.replace("Airdome's", "Inflatable Tent's")
            part = part.replace("Airdome", "Inflatable Tent")
            part = part.replace("airdome.com", "inflatabletents.com")
            parts[i] = part
        else:
            # Tag node: Replace strictly in alt and title attributes
            part = re.sub(r'alt="([^"]*?)Airdome([^"]*?)"', r'alt="\1Inflatable Tent\2"', part)
            part = re.sub(r'title="([^"]*?)Airdome([^"]*?)"', r'title="\1Inflatable Tent\2"', part)
            # Replace airdome.com to inflatabletents.com in hrefs if any
            part = re.sub(r'href="(https?://)?airdome\.com([^"]*)"', r'href="\1inflatabletents.com\2"', part)
            parts[i] = part
    return "".join(parts)

base_dir = "/Users/seb/Downloads/airdome.com/inflatabletents"
exclude_dirs = {"de", "es", "fr", "pl", "pt", "it", "da", "nl", "nn", "sv", "wp-content", "wp-includes", "wp-json"}

for root, dirs, files in os.walk(base_dir):
    # modify dirs in-place to skip excluded directories
    dirs[:] = [d for d in dirs if d not in exclude_dirs]
    
    for file in files:
        if file.endswith(".html"):
            filepath = os.path.join(root, file)
            with open(filepath, "r", encoding="utf-8") as f:
                content = f.read()
            
            new_content = process_html_safely(content)
            
            if new_content != content:
                with open(filepath, "w", encoding="utf-8") as f:
                    f.write(new_content)
                print(f"Updated: {filepath}")

print("Site-wide text replacement complete.")
