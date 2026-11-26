import sqlite3
import json

with open('workflows/academic-dossier-generator.workflow.json', 'r', encoding='utf-8') as f:
    wf = json.load(f)

nodes_json = json.dumps(wf['nodes'])
connections_json = json.dumps(wf['connections'])

conn = sqlite3.connect('n8n-data/database.sqlite')
c = conn.cursor()

# Check what workflows exist
c.execute("SELECT id, name, active FROM workflow_entity")
rows = c.fetchall()
print("Found workflows in DB:", rows)

for row in rows:
    wf_id = row[0]
    print(f"Updating workflow {wf_id}...")
    c.execute(
        "UPDATE workflow_entity SET nodes = ?, connections = ?, active = 1, updatedAt = datetime('now') WHERE id = ?",
        (nodes_json, connections_json, wf_id)
    )

conn.commit()
conn.close()
print("Database updated successfully!")
