from bs4 import BeautifulSoup

with open('/Users/seb/Downloads/airdome.com/index.html', 'r', encoding='utf-8') as f:
    en_soup = f.read()
    
with open('/Users/seb/Downloads/airdome.com/de/index.html', 'r', encoding='utf-8') as f:
    de_soup = f.read()

en_nodes = BeautifulSoup(en_soup, 'html.parser').find_all(True)
de_nodes = BeautifulSoup(de_soup, 'html.parser').find_all(True)

print(f"EN tags: {len(en_nodes)}, DE tags: {len(de_nodes)}")

# Compare top a few tags
for i in range(10):
    print(en_nodes[i].name, de_nodes[i].name)
