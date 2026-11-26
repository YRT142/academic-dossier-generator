import sqlite3

conn = sqlite3.connect('n8n-data/database.sqlite')
c = conn.cursor()
c.execute("SELECT name FROM sqlite_master WHERE type='table' AND (name LIKE '%trigger%' OR name LIKE '%webhook%')")
print("Trigger/Webhook tables:", c.fetchall())

for t in c.fetchall():
    pass

c.execute("SELECT * FROM workflow_publication_trigger_status")
print("trigger status:", c.fetchall())
