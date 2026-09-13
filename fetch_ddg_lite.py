import urllib.request
import urllib.parse
from bs4 import BeautifulSoup
import re

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}

queries = [
    'Tandur Kitchen and Bar Oakville address',
    'Tandur Kitchen Oakville hours phone',
    'tandurkitchenandbar instagram Oakville',
    'Tandur Kitchen Oakville reviews'
]

results = []
for q in queries:
    url = "https://lite.duckduckgo.com/lite/"
    data = urllib.parse.urlencode({'q': q}).encode('utf-8')
    req = urllib.request.Request(url, data=data, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            html = resp.read().decode('utf-8', errors='ignore')
            soup = BeautifulSoup(html, 'html.parser')
            # lite duckduckgo puts results in table with class 'result-link' and 'result-snippet'
            snippets = [td.get_text(strip=True) for td in soup.find_all('td', class_='result-snippet')]
            links = [a.get('href') for a in soup.find_all('a', class_='result-link')]
            titles = [a.get_text(strip=True) for a in soup.find_all('a', class_='result-link')]
            results.append((q, list(zip(titles, links, snippets))))
    except Exception as e:
        results.append((q, [("Error", "", str(e))]))

with open('ddg_lite_results.txt', 'w', encoding='utf-8') as f:
    for q, items in results:
        f.write(f"=== {q} ===\n")
        for t, l, s in items[:8]:
            f.write(f"TITLE: {t}\nLINK: {l}\nSNIPPET: {s}\n\n")

print("Saved ddg_lite_results.txt")
