import os
from bs4 import BeautifulSoup
from deep_translator import GoogleTranslator
import re

base_dir = "/Users/seb/Downloads/airdome.com/inflatabletents"
langs = ["de", "es", "fr", "it", "nl", "da", "nn", "pl", "pt", "sv"]

with open(os.path.join(base_dir, "index.html"), "r", encoding="utf-8") as f:
    en_soup = BeautifulSoup(f.read(), "html.parser")

def translate_html(html_str, target_lang):
    if not html_str.strip(): return html_str
    # Simple logic: translate text inside elements, leaving HTML tags intact.
    # deep-translator strips SOME tags if they are complex, but we only have simple ones.
    # Actually, we can translate string fragments.
    try:
        translated = GoogleTranslator(source='en', target=target_lang).translate(html_str)
        return translated
    except Exception as e:
        print(f"Error translating: {e}")
        return html_str

def apply_selector(soup, en_soup, selector, is_meta=False, multi=False, force_html=False):
    en_nodes = en_soup.select(selector)
    target_nodes = soup.select(selector)
    
    if not en_nodes or not target_nodes:
        return
    
    for i in range(min(len(en_nodes), len(target_nodes))):
        en_node = en_nodes[i]
        t_node = target_nodes[i]
        
        if is_meta:
            new_text = en_node.get("content", "")
            if new_text:
                translated = translate_html(new_text, lang)
                t_node["content"] = translated
        elif force_html:
            # carefully translate inner HTML
            inner_html = "".join(str(c) for c in en_node.contents)
            translated = translate_html(inner_html, lang)
            t_node.clear()
            t_node.append(BeautifulSoup(translated, "html.parser"))
        else:
            # We can translate text while keeping structure if we loop over strings
            # Or simpler: just translate literal string if it's purely text.
            for en_str, t_str in zip(en_node.find_all(string=True), t_node.find_all(string=True)):
                if en_str.strip():
                    translated = translate_html(en_str, lang)
                    t_str.replace_with(translated)
        if not multi:
            break

for lang in langs:
    print(f"Processing {lang}...")
    filepath = os.path.join(base_dir, lang, "index.html")
    if not os.path.exists(filepath):
        continue
        
    with open(filepath, "r", encoding="utf-8") as f:
        soup = BeautifulSoup(f.read(), "html.parser")
        
    # Target elements carefully based on English changes
    apply_selector(soup, en_soup, "title", force_html=True)
    apply_selector(soup, en_soup, "meta[property='og:title']", is_meta=True)
    
    apply_selector(soup, en_soup, ".header .content-middle p.top-title", force_html=True)
    apply_selector(soup, en_soup, ".header .content-middle h1.title", force_html=True)
    apply_selector(soup, en_soup, ".header .content-middle div.content p", force_html=True)
    
    apply_selector(soup, en_soup, ".flex-brand-slider h2.title", force_html=True)
    
    apply_selector(soup, en_soup, ".flex-impression-block h2.title", multi=True, force_html=True)
    apply_selector(soup, en_soup, ".flex-impression-block p.top-title", multi=True, force_html=True)
    apply_selector(soup, en_soup, ".flex-impression-block .content p", multi=True, force_html=True)
    
    apply_selector(soup, en_soup, ".product-summary__inner .short-description p", multi=True, force_html=True)
    
    apply_selector(soup, en_soup, ".flex-how-it-works-block h2.title", force_html=True)
    apply_selector(soup, en_soup, ".flex-how-it-works-block p.top-title", multi=True, force_html=True)
    apply_selector(soup, en_soup, ".flex-how-it-works-block .content p", multi=True, force_html=True)
    
    # "Your Chance to Stand Out From the Crowd" => "Your Best Marketing Asset for Field Activations"
    apply_selector(soup, en_soup, ".flex-text-block h3", multi=True, force_html=True)
    apply_selector(soup, en_soup, ".flex-text-block .content p", multi=True, force_html=True)
    
    apply_selector(soup, en_soup, ".flex-create-your-3d-design h2.title", force_html=True)
    apply_selector(soup, en_soup, ".flex-create-your-3d-design .content p", force_html=True)

    with open(filepath, "w", encoding="utf-8") as f:
        f.write(str(soup))
    
    print(f"Updated {lang} index.html")

print("Done translating all languages.")
