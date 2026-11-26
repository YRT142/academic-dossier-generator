import sqlite3

conn = sqlite3.connect('n8n-data/database.sqlite')
c = conn.cursor()
c.execute("PRAGMA table_info(webhook_entity)")
print("webhook_entity schema:", c.fetchall())
c.execute("SELECT * FROM webhook_entity")
print("webhook_entity rows:", c.fetchall())
