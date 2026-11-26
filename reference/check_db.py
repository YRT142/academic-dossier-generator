import sqlite3, json

conn = sqlite3.connect('n8n-data/database.sqlite')
cursor = conn.cursor()
cursor.execute("SELECT id, name, active, nodes FROM workflow_entity WHERE id='ptfUkqjUCHjVqsxi'")
row = cursor.fetchone()
if row:
    print("ID:", row[0], "Name:", row[1], "Active:", row[2])
    nodes = json.loads(row[3])
    for n in nodes:
        if 'webhook' in n.get('type', '').lower():
            print("Node Name:", n.get('name'))
            print("Parameters:", n.get('parameters'))
            print("Webhook ID:", n.get('webhookId'))

cursor.execute("SELECT name FROM sqlite_master WHERE type='table'")
print("\nTables in n8n DB:", [r[0] for r in cursor.fetchall()])

cursor.execute("SELECT * FROM webhook_entity")
print("\nActive Webhooks:", cursor.fetchall())
