from dotenv import load_dotenv
import os

load_dotenv()

# API配置
API_TITLE = "ChainMind-Blockchain"
API_VERSION = "1.0.0"

# 通义千问
QWEN_API_KEY = os.getenv("QWEN_API_KEY","")
# 可选: qwen-turbo, qwen-plus, qwen-max
QWEN_MODEL= "qwen-turbo"

#  DashScope API（阿里云通义千问）
DASHSCOPE_API_KEY = os.getenv("DASHSCOPE_API_KEY", "")

# 向量数据库路径
VECTOR_DB_PATH = "./data/vector_dp"

#  支持的文档类型
SUPPORTED_EXTENSIONS = [".txt",".md",".pdf"]