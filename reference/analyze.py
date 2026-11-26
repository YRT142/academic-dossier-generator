import json

with open("reference/pdf_extract.json", encoding="utf-8") as f:
    pages = json.load(f)

print(f"Total pages: {len(pages)}")
for p in pages:
    txt = p["text"]
    for kw in ["course outcome", "abc analysis", "bloom", "syllabus", "text book", "gap identification", "target for po"]:
        if kw in txt.lower():
            snippet = txt.replace("\n", " ")[:140]
            print(f"Page {p['page']} ({kw}): {snippet}")
            break
