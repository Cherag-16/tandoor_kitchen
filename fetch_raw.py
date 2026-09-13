import urllib.request
import urllib.parse

headers = {
    'User-Agent': 'Mozilla/5.0'
}

url = "https://lite.duckduckgo.com/lite/"
data = urllib.parse.urlencode({'q': 'Tandur Kitchen and Bar Oakville'}).encode('utf-8')
req = urllib.request.Request(url, data=data, headers=headers)
try:
    with urllib.request.urlopen(req, timeout=10) as resp:
        html = resp.read().decode('utf-8', errors='ignore')
        with open('raw_lite.html', 'w', encoding='utf-8') as f:
            f.write(html)
        print("Saved raw_lite.html, length:", len(html))
except Exception as e:
    print("Error:", e)
