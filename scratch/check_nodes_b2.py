import sqlite3
import json

conn = sqlite3.connect('n8n-data/database.sqlite')
c = conn.cursor()
c.execute("SELECT nodes FROM workflow_history WHERE versionId = 'b27535f7-4c4a-41b3-b019-b350c71dec67'")
nodes = json.loads(c.fetchone()[0])
for n in nodes:
    print(n['id'], n['name'], n['type'])
