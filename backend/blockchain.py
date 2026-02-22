"""
Simple Blockchain Implementation
Features: Block structure, SHA-256 hashing, and Proof of Work mechanism
"""

import hashlib
import json
import time
from datetime import datetime
from typing import List, Dict, Any, Optional


class Block:
    """Represents a single block in the blockchain"""
    
    def __init__(self, index: int, timestamp: float, data: str, 
                 previous_hash: str, nonce: int = 0):
        self.index = index
        self.timestamp = timestamp
        self.data = data
        self.previous_hash = previous_hash
        self.nonce = nonce
        self.hash = self.calculate_hash()
    
    def calculate_hash(self) -> str:
        """Calculate SHA-256 hash of the block"""
        block_string = json.dumps({
            "index": self.index,
            "timestamp": self.timestamp,
            "data": self.data,
            "previous_hash": self.previous_hash,
            "nonce": self.nonce
        }, sort_keys=True)
        return hashlib.sha256(block_string.encode()).hexdigest()
    
    def to_dict(self) -> Dict[str, Any]:
        """Convert block to dictionary for JSON serialization"""
        return {
            "index": self.index,
            "timestamp": self.timestamp,
            "datetime": datetime.fromtimestamp(self.timestamp).strftime('%Y-%m-%d %H:%M:%S'),
            "data": self.data,
            "previous_hash": self.previous_hash,
            "hash": self.hash,
            "nonce": self.nonce
        }


class Blockchain:
    """Blockchain with Proof of Work consensus mechanism"""
    
    def __init__(self, difficulty: int = 4):
        self.chain: List[Block] = []
        self.difficulty = difficulty  # Number of leading zeros required in hash
        self.create_genesis_block()
    
    def create_genesis_block(self) -> None:
        """Create the first block in the blockchain"""
        genesis_block = Block(0, time.time(), "Genesis Block", "0")
        genesis_block.hash = self.proof_of_work(genesis_block)
        self.chain.append(genesis_block)
    
    def get_latest_block(self) -> Block:
        """Return the most recent block in the chain"""
        return self.chain[-1]
    
    def proof_of_work(self, block: Block) -> str:
        """
        Proof of Work algorithm
        Find a nonce that produces a hash with the required difficulty
        """
        target = "0" * self.difficulty
        
        while True:
            block.nonce += 1
            computed_hash = block.calculate_hash()
            
            if computed_hash[:self.difficulty] == target:
                return computed_hash
    
    def add_block(self, data: str) -> Dict[str, Any]:
        """
        Add a new block to the blockchain with mining
        Returns mining statistics
        """
        latest_block = self.get_latest_block()
        
        new_block = Block(
            index=latest_block.index + 1,
            timestamp=time.time(),
            data=data,
            previous_hash=latest_block.hash
        )
        
        # Mine the block (Proof of Work)
        start_time = time.time()
        new_block.hash = self.proof_of_work(new_block)
        mining_time = time.time() - start_time
        
        self.chain.append(new_block)
        
        return {
            "block": new_block.to_dict(),
            "mining_time": round(mining_time, 3),
            "attempts": new_block.nonce
        }
    
    def is_chain_valid(self) -> tuple[bool, Optional[str]]:
        """
        Validate the entire blockchain
        Returns (is_valid, error_message)
        """
        for i in range(1, len(self.chain)):
            current_block = self.chain[i]
            previous_block = self.chain[i - 1]
            
            # Verify current block's hash
            if current_block.hash != current_block.calculate_hash():
                return False, f"Block {i} has invalid hash"
            
            # Verify link to previous block
            if current_block.previous_hash != previous_block.hash:
                return False, f"Block {i} has invalid previous hash link"
            
            # Verify proof of work
            if not current_block.hash.startswith("0" * self.difficulty):
                return False, f"Block {i} doesn't meet proof of work requirement"
        
        return True, None
    
    def get_chain(self) -> List[Dict[str, Any]]:
        """Return the entire blockchain as a list of dictionaries"""
        return [block.to_dict() for block in self.chain]
    
    def get_chain_stats(self) -> Dict[str, Any]:
        """Get blockchain statistics"""
        total_transactions = sum(1 for block in self.chain if block.index > 0)
        total_nonces = sum(block.nonce for block in self.chain)
        
        return {
            "total_blocks": len(self.chain),
            "total_transactions": total_transactions,
            "difficulty": self.difficulty,
            "total_mining_attempts": total_nonces,
            "is_valid": self.is_chain_valid()[0]
        }
    
    def tamper_block(self, index: int, new_data: str) -> bool:
        """
        Tamper with a block's data (for demonstration purposes)
        Returns True if tampering was successful
        """
        if 0 <= index < len(self.chain):
            self.chain[index].data = new_data
            self.chain[index].hash = self.proof_of_work(self.chain[index])
            return True
        return False