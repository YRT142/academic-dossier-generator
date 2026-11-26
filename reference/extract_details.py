import json

with open('reference/pdf_extract.json', encoding='utf-8') as f:
    pages = json.load(f)

for p in pages:
    if p['page'] in [9, 10, 11, 14, 18, 29, 33, 53, 54, 55]:
        print(f"=== PAGE {p['page']} ===")
        print(p['text'][:1000])
