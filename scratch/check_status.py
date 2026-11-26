import sqlite3

conn = sqlite3.connect('n8n-data/database.sqlite')
c = conn.cursor()
c.execute("SELECT id, name, active, versionId, activeVersionId, isArchived FROM workflow_entity")
for row in c.fetchall():
    print("workflow_entity:", row)

c.execute("SELECT * FROM workflow_published_version")
print("workflow_published_version:", c.fetchall())

c.execute("SELECT * FROM webhook_entity")
print("webhook_entity:", c.fetchall())
