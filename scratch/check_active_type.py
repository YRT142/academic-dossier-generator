import sqlite3

conn = sqlite3.connect('n8n-data/database.sqlite')
c = conn.cursor()
c.execute("SELECT id, name, typeof(active), active, isArchived FROM workflow_entity")
print("workflow_entity active types:", c.fetchall())

c.execute("SELECT typeof(active) FROM workflow_entity")
print(c.fetchall())
