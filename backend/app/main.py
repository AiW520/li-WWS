from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import chat, blockchain

app = FastAPI(
    title="ChainMind-Blockchain",
    description="AI驱动的区块链知识助手",
    version="1.0.0"
)

# CORS 配置
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 注册路由
app.include_router(chat.router)
app.include_router(blockchain.router)

@app.get("/")
def root():
    return {"message": "ChainMind-Blockchain API", "docs": "/docs"}

@app.get("/health")
def health():
    return {"status": "healthy"}