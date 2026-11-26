import sqlite3

conn = sqlite3.connect('n8n-data/database.sqlite')
c = conn.cursor()
c.execute("PRAGMA table_info(shared_workflow)")
print("shared_workflow schema:", c.fetchall())
c.execute("SELECT * FROM shared_workflow")
print("shared_workflow rows:", c.fetchall())

c.execute("SELECT * FROM user")
print("users:", c.fetchall())
