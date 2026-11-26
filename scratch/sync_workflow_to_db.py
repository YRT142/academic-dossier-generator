import sqlite3
import json
import subprocess

# Run build_n8n_workflow.py first
subprocess.run(["python", "reference/build_n8n_workflow.py"], check=True)

with open('workflows/academic-dossier-generator.workflow.json', 'r', encoding='utf-8') as f:
    wf = json.load(f)

nodes_json = json.dumps(wf['nodes'])
connections_json = json.dumps(wf['connections'])
settings_json = json.dumps(wf['settings'])

conn = sqlite3.connect('n8n-data/database.sqlite')
c = conn.cursor()

wf_id = 'ptfUkqjUCHjVqsxi'
version_id = 'b27535f7-4c4a-41b3-b019-b350c71dec67'
webhook_node_id = '2382132e-22c1-4038-9e65-d5259d5edbf6'
webhook_id = 'c3e00196-db38-4f10-bcba-2838093901bb'

# 1. Update workflow_entity
c.execute("""
    UPDATE workflow_entity 
    SET nodes = ?, connections = ?, settings = ?, active = 1, activeVersionId = ?, versionId = ?, updatedAt = datetime('now')
    WHERE id = ?
""", (nodes_json, connections_json, settings_json, version_id, version_id, wf_id))

c.execute("UPDATE workflow_entity SET active = 0 WHERE id != ?", (wf_id,))

# 2. Update workflow_history
c.execute("""
    UPDATE workflow_history
    SET nodes = ?, connections = ?, settings = ?, updatedAt = datetime('now')
    WHERE versionId = ?
""", (nodes_json, connections_json, settings_json, version_id))

# 3. Update workflow_published_version
c.execute("DELETE FROM workflow_published_version WHERE workflowId = ?", (wf_id,))
c.execute("""
    INSERT INTO workflow_published_version (workflowId, publishedVersionId, createdAt, updatedAt)
    VALUES (?, ?, datetime('now'), datetime('now'))
""", (wf_id, version_id))

# 4. Update workflow_publication_trigger_status
c.execute("DELETE FROM workflow_publication_trigger_status WHERE workflowId = ?", (wf_id,))
c.execute("""
    INSERT INTO workflow_publication_trigger_status (workflowId, nodeId, versionId, status, errorMessage, createdAt, updatedAt, triggerKind)
    VALUES (?, ?, ?, 'activated', NULL, datetime('now'), datetime('now'), 'persisted')
""", (wf_id, webhook_node_id, version_id))

# 5. Update webhook_entity
c.execute("DELETE FROM webhook_entity WHERE workflowId = ?", (wf_id,))
c.execute("""
    INSERT INTO webhook_entity (workflowId, webhookPath, method, node, webhookId, pathLength)
    VALUES (?, 'academic-dossier', 'POST', 'Webhook Trigger', ?, 1)
""", (wf_id, webhook_id))

conn.commit()
conn.close()
print("Workflow fully synchronized with database.sqlite!")
