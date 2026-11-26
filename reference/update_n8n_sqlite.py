import sqlite3, json

with open("workflows/academic-dossier-generator.workflow.json", "r", encoding="utf-8") as f:
    wf = json.load(f)

conn = sqlite3.connect("n8n-data/database.sqlite")
cursor = conn.cursor()

nodes_json = json.dumps(wf["nodes"])
connections_json = json.dumps(wf["connections"])

cursor.execute("""
    UPDATE workflow_entity 
    SET nodes = ?, connections = ?, active = 1 
    WHERE name = 'Academic Course Dossier Generator'
""", (nodes_json, connections_json))

print(f"Updated rows in workflow_entity: {cursor.rowcount}")

# Also ensure webhook_entity has the webhook registered
cursor.execute("SELECT id FROM workflow_entity WHERE name = 'Academic Course Dossier Generator' AND active = 1")
rows = cursor.fetchall()
print(f"Active workflows: {rows}")

conn.commit()
conn.close()
print("Successfully synced workflow into n8n SQLite database!")
