from bs4 import BeautifulSoup
import re

with open('google_results.html', encoding='utf-8') as f:
    soup = BeautifulSoup(f.read(), 'html.parser')

# Let's search for text containing Oakville, ON, postal code, phone, hours
text = soup.get_text(separator='\n')
lines = [l.strip() for l in text.splitlines() if l.strip()]

with open('google_extracted.txt', 'w', encoding='utf-8') as out:
    for line in lines:
        if any(k in line.lower() for k in ['oakville', 'tandur', 'ontario', 'closed', 'open', 'review', 'am', 'pm', 'street', 'road', 'blvd', 'dr', 'way', 'hwy', 'phone', 'menu', 'tandoor']):
            out.write(line + '\n')

print("Extracted to google_extracted.txt")
