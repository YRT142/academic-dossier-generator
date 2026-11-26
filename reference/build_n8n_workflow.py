import json
import uuid

# Read backend JS modules
with open("backend/validation.js", "r", encoding="utf-8") as f:
    validation_js = f.read()

with open("backend/data-normalizer.js", "r", encoding="utf-8") as f:
    normalizer_js = f.read()

with open("backend/calculations.js", "r", encoding="utf-8") as f:
    calc_js = f.read()

with open("backend/report-generator.js", "r", encoding="utf-8") as f:
    report_js = f.read()

# Build self-contained code for Node 1: Validate & Normalize
validate_normalize_code = f"""// 1. Inlined Validation and Data Normalization logic
{validation_js}

{normalizer_js}

// n8n Item processing
const inputData = $json;
const validationResult = validateDossierInput(inputData);

if (validationResult.errors && validationResult.errors.length > 0) {{
  return {{
    isValid: false,
    errors: validationResult.errors,
    warnings: validationResult.warnings
  }};
}}

const normalized = normalizeDossierInput(inputData);
return {{
  isValid: true,
  normalized: normalized,
  warnings: validationResult.warnings
}};
"""

# Build self-contained code for Node 2: Calculations
calc_code = f"""// 2. Inlined Calculations Engine
{calc_js}

const normalized = $json.normalized;
const calcResults = runAllCalculations(normalized);

return {{
  normalized: normalized,
  calcResults: calcResults,
  warnings: $json.warnings || []
}};
"""

# Build self-contained code for Node 3: HTML Report Generator
report_code = f"""// 3. Inlined HTML & Inline SVG Report Generator
{report_js}

const normalized = $json.normalized;
const calcResults = $json.calcResults;

const html = generateReport(normalized, calcResults);

return {{
  html: html,
  summary: calcResults.summary
}};
"""

workflow = {
  "name": "Academic Course Dossier Generator",
  "nodes": [
    {
      "parameters": {
        "httpMethod": "POST",
        "path": "academic-dossier",
        "responseMode": "responseNode",
        "options": {}
      },
      "id": str(uuid.uuid4()),
      "name": "Webhook Trigger",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2,
      "position": [240, 300],
      "webhookId": "academic-dossier-webhook"
    },
    {
      "parameters": {
        "mode": "runOnceForEachItem",
        "jsCode": validate_normalize_code
      },
      "id": str(uuid.uuid4()),
      "name": "Validate & Normalize Input",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [460, 300]
    },
    {
      "parameters": {
        "conditions": {
          "options": {
            "caseSensitive": True,
            "leftValue": "",
            "typeValidation": "strict"
          },
          "conditions": [
            {
              "id": "condition-is-valid",
              "leftValue": "={{ $json.isValid }}",
              "rightValue": True,
              "operator": {
                "type": "boolean",
                "operation": "equals"
              }
            }
          ],
          "combinator": "and"
        }
      },
      "id": str(uuid.uuid4()),
      "name": "Is Input Valid?",
      "type": "n8n-nodes-base.if",
      "typeVersion": 2,
      "position": [680, 300]
    },
    {
      "parameters": {
        "mode": "runOnceForEachItem",
        "jsCode": calc_code
      },
      "id": str(uuid.uuid4()),
      "name": "Run Attainment Calculations",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [900, 220]
    },
    {
      "parameters": {
        "mode": "runOnceForEachItem",
        "jsCode": report_code
      },
      "id": str(uuid.uuid4()),
      "name": "Generate Dossier HTML",
      "type": "n8n-nodes-base.code",
      "typeVersion": 2,
      "position": [1120, 220]
    },
    {
      "parameters": {
        "respondWith": "text",
        "responseBody": "={{ $json.html }}",
        "options": {
          "responseHeaders": {
            "entries": [
              {
                "name": "Content-Type",
                "value": "text/html; charset=utf-8"
              }
            ]
          }
        }
      },
      "id": str(uuid.uuid4()),
      "name": "Respond with Dossier HTML",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.1,
      "position": [1340, 220]
    },
    {
      "parameters": {
        "respondWith": "json",
        "responseBody": "={{ JSON.stringify({ error: 'Validation Failed', details: $json.errors, warnings: $json.warnings }) }}",
        "options": {
          "responseCode": 400
        }
      },
      "id": str(uuid.uuid4()),
      "name": "Respond with Validation Error",
      "type": "n8n-nodes-base.respondToWebhook",
      "typeVersion": 1.1,
      "position": [900, 420]
    }
  ],
  "pinData": {},
  "connections": {
    "Webhook Trigger": {
      "main": [
        [
          {
            "node": "Validate & Normalize Input",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Validate & Normalize Input": {
      "main": [
        [
          {
            "node": "Is Input Valid?",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Is Input Valid?": {
      "main": [
        [
          {
            "node": "Run Attainment Calculations",
            "type": "main",
            "index": 0
          }
        ],
        [
          {
            "node": "Respond with Validation Error",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Run Attainment Calculations": {
      "main": [
        [
          {
            "node": "Generate Dossier HTML",
            "type": "main",
            "index": 0
          }
        ]
      ]
    },
    "Generate Dossier HTML": {
      "main": [
        [
          {
            "node": "Respond with Dossier HTML",
            "type": "main",
            "index": 0
          }
        ]
      ]
    }
  },
  "active": False,
  "settings": {
    "executionOrder": "v1"
  },
  "versionId": str(uuid.uuid4()),
  "meta": {
    "instanceId": "academic-dossier-generator"
  },
  "tags": []
}

with open("workflows/academic-dossier-generator.workflow.json", "w", encoding="utf-8") as f:
    json.dump(workflow, f, indent=2, ensure_ascii=False)

print("Generated workflows/academic-dossier-generator.workflow.json successfully!")
