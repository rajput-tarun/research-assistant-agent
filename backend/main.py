from fastapi import FastAPI, WebSocket ,  WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from Agent.agent_manager import AgentManager
from pydantic import BaseModel
from typing import Any, Dict

app = FastAPI()
agent = AgentManager()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.websocket("/ws/query")
async def websocket_query(websocket: WebSocket):
    await websocket.accept()
    print("WebSocket connected")

    try:
        while True:
            data = await websocket.receive_json()
            query = data.get("query")
            if not query:
                await websocket.send_json({"error": "Query not provided"})
                continue

            await agent.process_query(query, websocket)
            await websocket.send_json({"status": "done"})

    except WebSocketDisconnect:
        print("WebSocket disconnected")
    except Exception as e:
        await websocket.send_json({"error": str(e)})

@app.get("/health")
async def health() -> Dict[str, Any]:
    return {"status": "ok"}

class QueryRequest(BaseModel):
    query: str

@app.post("/api/query")
async def api_query(payload: QueryRequest) -> Dict[str, Any]:
    # process_query is async due to optional websocket sends; call directly with await
    result = await agent.process_query(payload.query, websocket=None)
    return result