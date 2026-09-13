import urllib.request
from bs4 import BeautifulSoup

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
}

url = "https://restaurantguru.com/Tandur-Kitchen-and-Bar-Oakville/reviews"
try:
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=10) as resp:
        html = resp.read().decode('utf-8', errors='ignore')
        soup = BeautifulSoup(html, 'html.parser')
        reviews = []
        for card in soup.find_all('div', class_=lambda c: c and 'review' in c.lower()):
            text = card.get_text(separator=' ', strip=True)
            if len(text) > 40:
                reviews.append(text)
        with open('guru_reviews.txt', 'w', encoding='utf-8') as f:
            f.write('\n===\n'.join(reviews))
        print("Saved guru_reviews.txt, count:", len(reviews))
except Exception as e:
    print("Error:", e)
