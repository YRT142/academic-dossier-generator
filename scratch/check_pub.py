import sqlite3

conn = sqlite3.connect('n8n-data/database.sqlite')
c = conn.cursor()
c.execute("PRAGMA table_info(workflow_published_version)")
print('workflow_published_version columns:', c.fetchall())

c.execute("SELECT * FROM workflow_published_version")
print('workflow_published_version rows:', c.fetchall())

c.execute("SELECT id, active, activeVersionId, versionId FROM workflow_entity")
print('workflow_entity active/version:', c.fetchall())
