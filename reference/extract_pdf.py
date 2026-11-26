import pdfplumber
import json

pages_data = []
with pdfplumber.open('reference/DATA SCIENCE COURSE FILE.pdf') as pdf:
    total = len(pdf.pages)
    print(f'Total pages: {total}')
    for i, page in enumerate(pdf.pages):
        text = page.extract_text() or ''
        pages_data.append({'page': i+1, 'text': text})
        print(f'\n========== PAGE {i+1} of {total} ==========')
        print(text[:2000])
        if i >= 56:
            break

with open('reference/pdf_extract.json', 'w', encoding='utf-8') as f:
    json.dump(pages_data, f, ensure_ascii=False, indent=2)
print('\n\nExtraction complete. Saved to reference/pdf_extract.json')
