#!/bin/bash
# Nested Tables API - Curl Requests for Postman

BASE_URL="http://localhost:3000"

# ============= DataFolder =============

# GET all DataFolders
curl -X GET "${BASE_URL}/DataFolders"

# GET DataFolder by ID
curl -X GET "${BASE_URL}/DataFolder?id=1"

# POST - Create DataFolder
curl -X POST "${BASE_URL}/DataFolder" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Data Folder",
    "createDate": "2025-12-11T00:00:00Z",
    "publishDate": "2025-12-11T00:00:00Z"
  }'

# PUT - Update DataFolder
curl -X PUT "${BASE_URL}/DataFolder/1" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Data Folder",
    "publishDate": "2025-12-12T00:00:00Z"
  }'

# DELETE - Delete DataFolder
curl -X DELETE "${BASE_URL}/DataFolder/1"

# ============= DataFile =============

# GET all DataFiles
curl -X GET "${BASE_URL}/DataFiles"

# GET DataFile by ID
curl -X GET "${BASE_URL}/DataFile?id=1"

# POST - Create DataFile
curl -X POST "${BASE_URL}/DataFile" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Data File",
    "createDate": "2025-12-11T00:00:00Z",
    "dataFolder": { "id": 1 }
  }'

# PUT - Update DataFile
curl -X PUT "${BASE_URL}/DataFile/1" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Data File"
  }'

# DELETE - Delete DataFile
curl -X DELETE "${BASE_URL}/DataFile/1"

# ============= FileAttribute =============

# GET all FileAttributes
curl -X GET "${BASE_URL}/FileAttributes"

# GET FileAttribute by ID
curl -X GET "${BASE_URL}/FileAttribute?id=1"

# POST - Create FileAttribute
curl -X POST "${BASE_URL}/FileAttribute" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Attribute",
    "include": true,
    "required": true,
    "dataFile": { "id": 1 }
  }'

# PUT - Update FileAttribute
curl -X PUT "${BASE_URL}/FileAttribute/1" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Attribute",
    "required": false
  }'

# DELETE - Delete FileAttribute
curl -X DELETE "${BASE_URL}/FileAttribute/1"

# ============= AttributeFilter =============

# GET all AttributeFilters
curl -X GET "${BASE_URL}/AttributeFilters"

# GET AttributeFilter by ID
curl -X GET "${BASE_URL}/AttributeFilter?id=1"

# POST - Create AttributeFilter
curl -X POST "${BASE_URL}/AttributeFilter" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Filter",
    "description": "Filter description",
    "parameters": { "key": "value", "condition": "equals" },
    "fileAttribute": { "id": 1 }
  }'

# PUT - Update AttributeFilter
curl -X PUT "${BASE_URL}/AttributeFilter/1" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Filter",
    "description": "Updated description",
    "parameters": { "key": "newvalue" }
  }'

# DELETE - Delete AttributeFilter
curl -X DELETE "${BASE_URL}/AttributeFilter/1"
