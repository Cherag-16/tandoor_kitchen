import urllib.request
import urllib.parse
import re

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}

# Let's search Google
query = "tandur kitchen and bar oakville"
url = f"https://www.google.com/search?q={urllib.parse.quote(query)}"
req = urllib.request.Request(url, headers=headers)
try:
    with urllib.request.urlopen(req, timeout=10) as response:
        html = response.read().decode('utf-8', errors='ignore')
        with open('google_results.html', 'w', encoding='utf-8') as f:
            f.write(html)
        print("Google search saved, size:", len(html))
except Exception as e:
    print("Google error:", e)
