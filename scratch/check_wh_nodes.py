import sqlite3
import json

conn = sqlite3.connect('n8n-data/database.sqlite')
c = conn.cursor()
c.execute("SELECT versionId, nodes FROM workflow_history")
for row in c.fetchall():
    print("Version:", row[0])
    nodes = json.loads(row[1])
    for n in nodes:
        if n['type'] == 'n8n-nodes-base.webhook':
            print("Webhook node:", json.dumps(n, indent=2))
