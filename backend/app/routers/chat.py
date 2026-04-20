from fastapi import APIRouter
from pydantic import BaseModel
import httpx
import json

router = APIRouter(prefix="/chat",tags=["聊天"])

chat_history = {}

class ChatRequest(BaseModel):
    question: str
    session_id: str = "default"

class ChatResponse(BaseModel):
    answer: str
    sources: list

@router.post("/",response_model=ChatResponse)
async def chat(request: ChatRequest):
    """"
    聊天问答接口
    使用 Ollama 本地模型
    """
    try:
        # 调用 Ollama API
        async with httpx.AsyncClient(timeout=120.0) as client:
            response = await client.post(
                "http://localhost:11434/api/generate",
                json={
                    "model": "deepseek-coder:6.7b",
                    "prompt": f"你是一个区块链知识助手，请回答用户的问题。如果问题与区块链无关，也可以回答。\n\n问题：{request.question}",
                    "stream": False
                }
            )
            result = response.json()
            answer = result.get("response", "抱歉，暂时无法回答")
    except Exception as e:
        answer = f"抱歉，AI 服务暂时不可用：{str(e)}" 

     # 保存历史
    if request.session_id not in chat_history:
        chat_history[request.session_id] = []
    chat_history[request.session_id].append({
        "question": request.question,
        "answer": answer
    })

    return ChatResponse(
        answer=answer,
        sources=[
            {"title": "FISCO BCOS白皮书", "page":10},
            {"title": "区块链术语表","page": 3}
        ]
    )

@router.get("/history/{session_id}")
async def get_history(session_id: str):
    """ 获取聊天历史 """
    return {"session_id": session_id,"messages":chat_history.get(session_id, [])}