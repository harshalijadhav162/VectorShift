<!-- Copied/created for VectorShift repo: concise, actionable guidance for AI coding agents -->
# VectorShift — Copilot Instructions

This file contains targeted, repository-specific guidance to help an AI assistant be immediately productive working in this codebase.

Key points (quick):
- **Frontend**: React + React Flow app in `frontend/` (dev: `npm start`).
- **State**: `frontend/src/store.js` (Zustand) is the single client-side source of truth for nodes/edges.
- **Node components**: `frontend/src/nodes/*` and the `nodeTypes` map in `frontend/src/ui.js` control available drag/drop node kinds.
- **Toolbar**: `frontend/src/toolbar.js` adds draggable node tokens — add entries here when adding new node types.
- **Backend**: Simple FastAPI app in `backend/main.py` (dev: `uvicorn main:app --reload` from `backend/`). It exposes `POST /pipelines/parse` and uses `networkx` to check DAG validity.
- **Integration**: `frontend/src/submit.js` POSTs `{ nodes, edges }` to `http://localhost:8000/pipelines/parse` and expects JSON `{ num_nodes, num_edges, is_dag }`.

Architecture & dataflow (short):
- The UI (React + React Flow) builds an in-memory graph (nodes/edges) in the browser using `useStore` (Zustand). Nodes are created via drag/drop (dataTransfer payload `application/reactflow`) and receive IDs via `getNodeID(type)` which yields strings like `"llm-1"`.
- The Submit button serializes `nodes` and `edges` from the store and POSTs to the backend parse endpoint which constructs a NetworkX DiGraph from `edges` and returns basic graph metadata.

Project-specific conventions (do not invent formats):
- Node ID format: `${type}-${n}` produced by `getNodeID` in `frontend/src/store.js`.
- Node payload shape (what frontend sends): `nodes` are objects with at least `id`, `type`, `position`, and `data` (see `ui.js` and node components). `edges` are objects with at least `source` and `target` keys.
- Node type strings: examples used in code — `customInput`, `llm`, `customOutput`, `text`, `fileSave`, `note`, `transformation`, `integration`, `filter`. Keep exact casing when registering types.

How to add a new node type (exact recipe):
1. Add a React node component under `frontend/src/nodes/YourNode.js`. Follow patterns in `textNode.js` or `llmNode.js`.
2. Import and register it in `frontend/src/ui.js` by adding to the `nodeTypes` map with the matching key string.
3. Add a draggable control in `frontend/src/toolbar.js` using the same `type` string (a `DraggableNode` exists and is used everywhere).
4. Use `getNodeID('yourType')` if you need a canonical id format.

Common developer workflows (commands):
- Start backend (from repo root):
  - Windows PowerShell:
    ```powershell
    cd backend; python -m venv .venv; .\.venv\Scripts\Activate.ps1; pip install -r requirements.txt; uvicorn main:app --reload --host 0.0.0.0 --port 8000
    ```
- Start frontend (from repo root):
  - Windows PowerShell:
    ```powershell
    cd frontend; npm install; npm start
    ```
- Submit flow: open React app at `http://localhost:3000`, build a graph, then click Submit to POST to `http://localhost:8000/pipelines/parse`.

Notes about CORS and endpoints:
- Backend `allow_origins` is set to `http://localhost:3000` in `backend/main.py`. If frontend runs on a different origin, update `allow_origins`.
- Submit URL is hard-coded to `http://localhost:8000/pipelines/parse` in `frontend/src/submit.js` — update this if backend host/port changes.

Testing & debugging tips:
- Backend: `uvicorn` logs show request/response and stack traces. The parse endpoint returns a small JSON payload — use `curl` or Postman to reproduce.
- Frontend: React devtools / browser console. The store (Zustand) holds `nodes` and `edges`; inspect them before submitting.

Files to read first (high signal):
- `backend/main.py` — API surface and core parsing logic (NetworkX).
- `backend/requirements.txt` — dependencies used by backend.
- `frontend/src/store.js` — node/edge lifecycle and ID scheme.
- `frontend/src/ui.js` — React Flow setup and `nodeTypes` map.
- `frontend/src/toolbar.js` and `frontend/src/draggableNode.js` — draggable node creation UX.
- `frontend/src/submit.js` — integration with backend parse endpoint.

What to avoid changing without asking:
- The node ID convention (`type-n`) unless you update `getNodeID` and all consumers.
- The `type` strings used in `toolbar.js` and `ui.js` — these must remain consistent across imports.
- Hardcoded origins/URLs in `backend/main.py` and `frontend/src/submit.js` — coordinate any change across both sides.

If you need more context or to extend the backend to accept richer node metadata, ask for:
- example node JSON payloads you expect to support, and where that metadata should be validated or persisted.

If something here is unclear, tell me which area (backend parsing, adding node types, or run/debug) you want expanded and I'll update this file.

**Example payloads & quick tests**
- Minimal `nodes`/`edges` JSON (curl):

```bash
curl -X POST http://localhost:8000/pipelines/parse \
  -H "Content-Type: application/json" \
  -d '{"nodes":[{"id":"input-1","type":"customInput","position":{"x":0,"y":0},"data":{"id":"input-1"}}],"edges":[]}'
```

- PowerShell `Invoke-RestMethod` example:

```powershell
$payload = @{ 
  nodes = @(@{ id = 'input-1'; type = 'customInput'; position = @{ x = 0; y = 0 }; data = @{ id = 'input-1' } })
  edges = @()
}
Invoke-RestMethod -Uri http://localhost:8000/pipelines/parse -Method Post -Body ($payload | ConvertTo-Json -Depth 5) -ContentType 'application/json'
```

These return a JSON object like `{ "num_nodes": 1, "num_edges": 0, "is_dag": true }` when successful.
