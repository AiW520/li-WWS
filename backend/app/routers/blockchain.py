from fastapi import APIRouter
from app.services.blockchain_tools import (
    get_block_info,
    decode_transaction,
    verify_smart_contract
)

router = APIRouter(prefix="/blockchain", tags=["区块链"])

@router.get("/block/{chain}/{block_number}")
async def get_block(chain: str, block_number: int):
    """查询区块信息 """
    return get_block_info(chain,block_number)

@router.get("/transaction/{tx_hash}")
async def get_transaction(tx_hash: str):
    """ 查询交易信息 """
    return decode_transaction(tx_hash)

@router.get("/contract/{address}/verify")
async def verify_contract(address: str):
    """验证合约"""
    return verify_smart_contract(address)