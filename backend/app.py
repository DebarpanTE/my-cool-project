"""
Flask Web Application for Blockchain Interface
Provides REST API and web interface for blockchain operations
"""

from flask import Flask, render_template, request, jsonify
import sys
import os

# Add backend directory to path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from blockchain import Blockchain

app = Flask(__name__, 
            template_folder='../templates',
            static_folder='../static')

# Initialize blockchain with difficulty 4
blockchain = Blockchain(difficulty=4)


@app.route('/')
def index():
    """Serve the main web interface"""
    return render_template('index.html')


@app.route('/api/chain', methods=['GET'])
def get_chain():
    """Get the entire blockchain"""
    return jsonify({
        "chain": blockchain.get_chain(),
        "length": len(blockchain.chain)
    })


@app.route('/api/mine', methods=['POST'])
def mine_block():
    """Mine a new block with provided data"""
    data = request.json.get('data', '')
    
    if not data:
        return jsonify({"error": "No data provided"}), 400
    
    try:
        result = blockchain.add_block(data)
        return jsonify({
            "success": True,
            "message": "Block mined successfully!",
            "block": result["block"],
            "mining_time": result["mining_time"],
            "attempts": result["attempts"]
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route('/api/validate', methods=['GET'])
def validate_chain():
    """Validate the blockchain"""
    is_valid, error = blockchain.is_chain_valid()
    
    return jsonify({
        "is_valid": is_valid,
        "message": "Blockchain is valid!" if is_valid else f"Invalid: {error}"
    })


@app.route('/api/stats', methods=['GET'])
def get_stats():
    """Get blockchain statistics"""
    return jsonify(blockchain.get_chain_stats())


@app.route('/api/tamper', methods=['POST'])
def tamper_block():
    """Tamper with a block (demonstration of security)"""
    block_index = request.json.get('index')
    new_data = request.json.get('data', '')
    
    if block_index is None:
        return jsonify({"error": "No block index provided"}), 400
    
    success = blockchain.tamper_block(int(block_index), new_data)
    
    if success:
        return jsonify({
            "success": True,
            "message": "Block tampered! Check validation to see the chain is now invalid."
        })
    else:
        return jsonify({"error": "Invalid block index"}), 400


@app.route('/api/difficulty', methods=['POST'])
def set_difficulty():
    """Change mining difficulty"""
    difficulty = request.json.get('difficulty')
    
    if difficulty is None or difficulty < 1 or difficulty > 6:
        return jsonify({"error": "Difficulty must be between 1 and 6"}), 400
    
    blockchain.difficulty = int(difficulty)
    
    return jsonify({
        "success": True,
        "message": f"Mining difficulty set to {difficulty}",
        "difficulty": blockchain.difficulty
    })


if __name__ == '__main__':
    print("🔗 Starting Blockchain Application...")
    print("📍 Access the app at: http://localhost:5000")
    print("⛏️  Mining difficulty:", blockchain.difficulty)
    app.run(debug=True, host='0.0.0.0', port=5000)