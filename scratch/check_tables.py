import sqlite3

conn = sqlite3.connect('n8n-data/database.sqlite')
c = conn.cursor()
c.execute("SELECT name FROM sqlite_master WHERE type='table' AND name LIKE '%workflow%'")
print('Workflow tables:', c.fetchall())

c.execute("SELECT name FROM sqlite_master WHERE type='table' AND name LIKE '%version%'")
print('Version tables:', c.fetchall())

c.execute("PRAGMA table_info(workflow_history)")
print('workflow_history columns:', c.fetchall())

c.execute("SELECT versionId, workflowId, authors FROM workflow_history")
print('workflow_history rows:', c.fetchall())
