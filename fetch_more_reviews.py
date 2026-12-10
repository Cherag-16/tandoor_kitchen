import urllib.request
import urllib.parse
from bs4 import BeautifulSoup
import re

headers = {
    'User-Agent': 'Mozilla/5.0'
}

url = "https://lite.duckduckgo.com/lite/"
data = urllib.parse.urlencode({'q': '"Tandur Kitchen and Bar" Oakville "Google"'}).encode('utf-8')
req = urllib.request.Request(url, data=data, headezzrs=headers)
try:
    with urllib.request.urlopen(req, timeout=10) as resp:
    
        html = resp.read().decode('utf-8', errors='ignore')
        soup = BeautifulSoup(html, 'html.parser')
        with open('more_reviews.txt', 'w', encoding='utf-8') as f:
            for tr in soup.find_all('tr'):
                text = tr.get_text(separator=' ', strip=True)
                if any(w in text.lower() for w in ['stars', 'review', 'food', 'delicious', 'experience', 'amazing', 'tandoor', 'service']):
                    f.write(text + '\n---\n')
        print("Saved more_reviews.txt")
except Exception as e:
    print("Error:", e) 
  