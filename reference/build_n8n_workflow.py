import json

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
let inputData = ($json.body !== undefined && $json.body !== null) ? $json.body : $json;
if (typeof inputData === 'string') {{
  try {{ inputData = JSON.parse(inputData); }} catch (_) {{}}
}}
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
      "id": "2382132e-22c1-4038-9e65-d5259d5edbf6",
      "name": "Webhook Trigger",
      "type": "n8n-nodes-base.webhook",
      "typeVersion": 2,
      "position": [240, 300],
      "webhookId": "c3e00196-db38-4f10-bcba-2838093901bb"
    },
    {
      "parameters": {
        "mode": "runOnceForEachItem",
        "jsCode": validate_normalize_code
      },
      "id": "992923e2-5a8f-48d7-82f4-d56fbce1fcb3",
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
      "id": "b0226727-f79a-4929-bfdb-01da0900c4e3",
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
      "id": "051863b2-433c-4f3a-8bc8-7bd14f037f8b",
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
      "id": "6652faad-88cc-4e0a-8d75-9bf18497ffd1",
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
      "id": "fc5ae811-091c-4d03-94e2-cde6bfdf2e37",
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
      "id": "a3bd9c0a-8860-400c-b299-b2520b2cc30a",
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
  "active": True,
  "settings": {
    "executionOrder": "v1"
  },
  "versionId": "b27535f7-4c4a-41b3-b019-b350c71dec67",
  "meta": {
    "instanceId": "academic-dossier-generator"
  },
  "tags": []
}

with open("workflows/academic-dossier-generator.workflow.json", "w", encoding="utf-8") as f:
    json.dump(workflow, f, indent=2, ensure_ascii=False)

print("Generated workflows/academic-dossier-generator.workflow.json successfully!")
