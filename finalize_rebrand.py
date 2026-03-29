import os
import glob

base_dir = "/Users/seb/Downloads/airdome.com/inflatabletents"

replacements = {
    "Airdomes": "Inflatable Tents",
    "Airdome®": "Inflatable Tent®",
    "Airdome": "Inflatable Tent",
    "airdome.com": "inflatabletents.com",
    "airdome.official": "inflatabletents",
    "AirdomeEU": "InflatableTentsEU",
    # Specific edge case to allow image paths that strictly have lowercase `airdome` to remain unbroken
    # So we don't blanket replace "airdome" lowercase unless it is the URL.
}

html_files = glob.glob(os.path.join(base_dir, "**/*.html"), recursive=True)

modified_count = 0

for filepath in html_files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original_content = content
    for old, new in replacements.items():
        content = content.replace(old, new)
        
    if content != original_content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        modified_count += 1

print(f"Scrubbed {modified_count} out of {len(html_files)} HTML files for old branding.")
