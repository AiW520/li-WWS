def get_block_info(chain: str, block_number: int) -> dict:
    """
    模拟查询区块信息
    实际项目中可以接入真实区块链节点
    """
    return {
        "chain": chain,
        "block_number": block_number,
        "hash": f"0x{'a' * 64}",
        "timestamp": 1700000000,
        "transactions_count": 42,
        "difficulty": 1000000000000
    }

def decode_transaction(tx_hash: str) -> dict:
    """模拟解析交易数据"""
    return {
        "hash": tx_hash,
        "from": "0x1234...abcd",
        "to": "0x5678...efgh",
        "value": "1.5 ETH",
        "status": "success"
    }

def verify_smart_contract(address: str) -> dict:
    """模拟验证合约"""
    return {
        "address": address,
        "name": "SampleToken",
        "compiler_version": "v0.8.20",
        "verified": True
    }