import urllib.request
from bs4 import BeautifulSoup
import json
import re

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}

# 1. Fetch RestaurantGuru menu
menu_url = "https://restaurantguru.com/menu-Tandur-Kitchen-and-Bar-Oakville-m1"
try:
    req = urllib.request.Request(menu_url, headers=headers)
    with urllib.request.urlopen(req, timeout=12) as resp:
        html = resp.read().decode('utf-8', errors='ignore')
        soup = BeautifulSoup(html, 'html.parser')
        for s in soup(['script', 'style', 'noscript', 'header', 'nav', 'footer']):
            s.decompose()
        text = soup.get_text(separator='\n', strip=True)
        with open('restaurantguru_menu.txt', 'w', encoding='utf-8') as f:
            f.write(text)
        print("Saved restaurantguru_menu.txt")
except Exception as e:
    print("Error menu:", e)

# 2. Fetch Uber Eats store page
ubereats_url = "https://www.ubereats.com/ca/store/tandur-2501-3rd-line-d4/C5We-C3mTh6xhZ08x3LKpw"
try:
    req = urllib.request.Request(ubereats_url, headers=headers)
    with urllib.request.urlopen(req, timeout=12) as resp:
        html = resp.read().decode('utf-8', errors='ignore')
        # Uber eats often has JSON-LD or initial data
        with open('ubereats_raw.html', 'w', encoding='utf-8') as f:
            f.write(html)
        print("Saved ubereats_raw.html")
except Exception as e:
    print("Error ubereats:", e)
