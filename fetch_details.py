import urllib.request
from bs4 import BeautifulSoup
import re

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}

urls = [
    ("restaurantguru", "https://restaurantguru.com/Tandur-Kitchen-and-Bar-Oakville"),
    ("desirig", "https://desirig.com/oakville-on/dhaba-restaurant/tandur-kitchen-and-bar"),
    ("canadanear", "https://canadanear.com/oakville/716942-tandur-kitchen-and-bar")
]

for name, url in urls:
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=12) as resp:
            html = resp.read().decode('utf-8', errors='ignore')
            soup = BeautifulSoup(html, 'html.parser')
            # remove scripts and styles
            for s in soup(['script', 'style', 'noscript', 'header', 'nav', 'footer']):
                s.decompose()
            text = soup.get_text(separator='\n', strip=True)
            with open(f'{name}_details.txt', 'w', encoding='utf-8') as f:
                f.write(text)
            print(f"Saved {name}_details.txt (len {len(text)})")
    except Exception as e:
        print(f"Error {name}:", e)
