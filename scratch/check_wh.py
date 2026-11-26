import sqlite3
import json

conn = sqlite3.connect('n8n-data/database.sqlite')
c = conn.cursor()
c.execute("SELECT versionId, nodes FROM workflow_history WHERE versionId = 'b27535f7-4c4a-41b3-b019-b350c71dec67'")
row = c.fetchone()
if row:
    nodes = json.loads(row[1])
    for n in nodes:
        if n['name'] == 'Validate & Normalize Input':
            lines = n['parameters']['jsCode'].splitlines()
            print("Validate & Normalize Input in published version:")
            print("\n".join(lines[-15:]))
