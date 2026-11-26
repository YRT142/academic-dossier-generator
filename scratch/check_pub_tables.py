import sqlite3

conn = sqlite3.connect('n8n-data/database.sqlite')
c = conn.cursor()

for tbl in ['workflow_publish_history', 'workflow_publication_outbox', 'workflow_publication_retry_state']:
    c.execute(f"PRAGMA table_info({tbl})")
    print(f"=== {tbl} schema ===")
    print(c.fetchall())
    c.execute(f"SELECT * FROM {tbl}")
    print(f"=== {tbl} rows ===")
    print(c.fetchall())
