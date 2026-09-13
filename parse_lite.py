from bs4 import BeautifulSoup

with open('raw_lite.html', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

with open('parsed_lite.txt', 'w', encoding='utf-8') as out:
    for tr in soup.find_all('tr'):
        text = tr.get_text(separator=' | ', strip=True)
        if text:
            out.write(text + '\n---\n')

print("Saved parsed_lite.txt")
