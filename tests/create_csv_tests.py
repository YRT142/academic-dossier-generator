import json
import copy

with open('tests/sample-dossier-data.json', 'r', encoding='utf-8') as f:
    base_data = json.load(f)

# Valid CSV test
valid_data = copy.deepcopy(base_data)
valid_data['assessments'][0]['studentMarks'] = []
valid_data['assessments'][0]['csvContent'] = "Roll No,Name,Marks,Max Marks\n101,Student A,24,30\n102,Student B,28,30\n103,Student C,18,30\n104,Student D,22,30"

with open('tests/test-valid-csv.json', 'w', encoding='utf-8') as f:
    json.dump(valid_data, f, indent=2)

# Invalid CSV test (no Marks column, unparseable)
invalid_data = copy.deepcopy(base_data)
invalid_data['assessments'][0]['studentMarks'] = []
invalid_data['assessments'][0]['csvContent'] = "Some,Random,Headers,Without\n1,2,3,4"

with open('tests/test-invalid-csv.json', 'w', encoding='utf-8') as f:
    json.dump(invalid_data, f, indent=2)

print("Generated test CSV files successfully!")
