import urllib.request
import urllib.parse
import json
import re

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
}

url = 'https://html.duckduckgo.com/html/?q=' + urllib.parse.quote('Tandur Kitchen and Bar Oakville')
req = urllib.request.Request(url, headers=headers)
with urllib.request.urlopen(req, timeout=10) as resp:
    html = resp.read().decode('utf-8', errors='ignore')

with open('ddg_dump.html', 'w', encoding='utf-8') as f:
    f.write(html)

print("Saved ddg_dump.html len:", len(html))
