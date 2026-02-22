# ⛓️ Simple Blockchain Application

A complete Python blockchain implementation with an interactive web interface. This project demonstrates core blockchain concepts including block structure, SHA-256 hashing, and Proof of Work consensus mechanism.

![Blockchain Explorer](https://img.shields.io/badge/Python-3.8+-blue.svg)
![Flask](https://img.shields.io/badge/Flask-3.0.0-green.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

## 🌟 Features

### Core Blockchain Features

- **Block Structure**: Each block contains index, timestamp, data, previous hash, nonce, and hash
- **SHA-256 Hashing**: Cryptographic hashing for block integrity
- **Proof of Work**: Mining mechanism with adjustable difficulty (1-6 leading zeros)
- **Chain Validation**: Complete blockchain integrity verification
- **Tamper Detection**: Demonstrates blockchain's immutability

### Web Interface Features

- **Real-time Blockchain Visualization**: View all blocks in the chain
- **Interactive Mining**: Mine new blocks with custom transaction data
- **Difficulty Adjustment**: Change mining difficulty on the fly
- **Chain Validation**: Verify blockchain integrity with one click
- **Tamper Testing**: Modify blocks to see how tampering is detected
- **Mining Statistics**: View mining time, attempts, and total statistics
- **Responsive Design**: Works on desktop and mobile devices

## 📁 Project Structure

```
blockchain_app/
├── backend/
│   ├── blockchain.py      # Core blockchain implementation
│   └── app.py             # Flask web application
├── frontend/              # (Reserved for future React/Vue implementation)
├── static/
│   ├── css/
│   │   └── styles.css     # Cyberpunk-themed styling
│   └── js/
│       └── app.js         # Interactive frontend logic
├── templates/
│   └── index.html         # Main web interface
├── requirements.txt       # Python dependencies
└── README.md             # This file
```

## 🚀 Getting Started

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- A modern web browser

### Installation

1. **Clone or download this project**

   ```bash
   cd blockchain_app
   ```

2. **Create a virtual environment (recommended)**

   ```bash
   python -m venv venv

   # On Windows
   venv\Scripts\activate

   # On macOS/Linux
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

### Running the Application

1. **Start the Flask server**

   ```bash
   cd backend
   python app.py
   ```

2. **Open your browser**
   Navigate to: `http://localhost:5000`

3. **Start exploring!**
   - Mine your first block
   - Adjust difficulty
   - Validate the chain
   - Try tampering with a block

## 💡 How to Use

### Mining a Block

1. Enter transaction data in the "Mine New Block" section
2. Click "Start Mining"
3. Watch the Proof of Work algorithm find the correct nonce
4. The new block will appear in the blockchain visualization

### Adjusting Difficulty

1. Use the slider in the "Settings" section
2. Select difficulty from 1 (easy) to 6 (hard)
3. Click "Update Difficulty"
4. Higher difficulty = more computing power required

### Validating the Chain

1. Click "Validate Chain" in the Actions section
2. The system checks:
   - Each block's hash is correct
   - Each block links to the previous block correctly
   - Each block meets the Proof of Work requirement

### Testing Tamper Detection

1. Click "Tamper Block"
2. Enter a block index and new data
3. Confirm the tampering
4. Click "Validate Chain" to see the chain is now invalid

## 🔧 Technical Details

### Blockchain Class

```python
class Blockchain:
    - create_genesis_block(): Creates the first block
    - add_block(data): Mines and adds a new block
    - proof_of_work(block): Finds valid nonce through mining
    - is_chain_valid(): Validates entire blockchain
    - get_chain(): Returns all blocks
```

### Block Class

```python
class Block:
    - index: Position in the chain
    - timestamp: Block creation time
    - data: Transaction data
    - previous_hash: Link to previous block
    - nonce: Number used once (for PoW)
    - hash: SHA-256 hash of block contents
```

### API Endpoints

| Endpoint          | Method | Description               |
| ----------------- | ------ | ------------------------- |
| `/api/chain`      | GET    | Get entire blockchain     |
| `/api/mine`       | POST   | Mine a new block          |
| `/api/validate`   | GET    | Validate blockchain       |
| `/api/stats`      | GET    | Get blockchain statistics |
| `/api/tamper`     | POST   | Tamper with a block       |
| `/api/difficulty` | POST   | Set mining difficulty     |

## 🎨 Design Philosophy

The interface features a **cyberpunk terminal aesthetic** with:

- Custom fonts (Syne for headings, JetBrains Mono for code)
- Neon green (#00ff88) primary color with cyan accents
- Animated grain overlay for texture
- Smooth transitions and hover effects
- Responsive grid layout

## 🔐 Security Concepts Demonstrated

1. **Immutability**: Once data is added, it cannot be changed without detection
2. **Chain Integrity**: Each block links to the previous block via hash
3. **Proof of Work**: Mining requires computational effort
4. **Tamper Evidence**: Any modification invalidates the chain

## 📚 Learning Resources

### What is Blockchain?

A blockchain is a distributed ledger that maintains a continuously growing list of records (blocks) secured using cryptography.

### What is Proof of Work?

A consensus mechanism that requires miners to solve a computationally difficult puzzle to add a block, making tampering expensive.

### Why SHA-256?

SHA-256 is a cryptographic hash function that produces a unique 256-bit hash. Even a tiny change in input produces a completely different hash.

## 🛠️ Development

### Running Tests

```bash
# Future: Add unit tests
python -m pytest tests/
```

### Code Structure

- `blockchain.py`: Pure Python blockchain logic (no Flask dependencies)
- `app.py`: Flask routes and API endpoints
- `app.js`: Frontend interactivity and API calls
- `styles.css`: Complete styling with animations

## 🚧 Future Enhancements

- [ ] Peer-to-peer networking
- [ ] Transaction verification
- [ ] Digital signatures
- [ ] Merkle trees
- [ ] Smart contracts
- [ ] Multiple node support
- [ ] WebSocket for real-time updates
- [ ] Export/import blockchain
- [ ] Advanced analytics dashboard

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 👨‍💻 Author

Built as an educational project to demonstrate blockchain fundamentals.

## 🙏 Acknowledgments

- Bitcoin whitepaper by Satoshi Nakamoto
- Blockchain concepts from various educational resources
- Modern web design inspiration from cyberpunk aesthetics

---

**Happy Mining! ⛏️**
