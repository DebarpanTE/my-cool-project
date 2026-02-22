// ===================================
// Blockchain Explorer - Interactive JavaScript
// ===================================

class BlockchainApp {
  constructor() {
    this.initializeElements();
    this.attachEventListeners();
    this.loadBlockchain();
    this.startAutoRefresh();
  }

  initializeElements() {
    // Form elements
    this.blockDataInput = document.getElementById("block-data");
    this.mineBtn = document.getElementById("mine-btn");
    this.miningStatus = document.getElementById("mining-status");
    this.miningResult = document.getElementById("mining-result");

    // Settings
    this.difficultySelect = document.getElementById("difficulty-select");
    this.currentDifficultySpan = document.getElementById("current-difficulty");
    this.updateDifficultyBtn = document.getElementById("update-difficulty-btn");

    // Actions
    this.validateBtn = document.getElementById("validate-btn");
    this.tamperBtn = document.getElementById("tamper-btn");
    this.refreshBtn = document.getElementById("refresh-btn");

    // Display elements
    this.blockchainContainer = document.getElementById("blockchain-container");
    this.blockCountSpan = document.getElementById("block-count");
    this.difficultySpan = document.getElementById("difficulty");
    this.chainStatusSpan = document.getElementById("chain-status");
    this.totalAttemptsSpan = document.getElementById("total-attempts");

    // Modal
    this.tamperModal = document.getElementById("tamper-modal");
    this.closeModal = document.getElementById("close-modal");
    this.cancelTamper = document.getElementById("cancel-tamper");
    this.confirmTamper = document.getElementById("confirm-tamper");
    this.tamperIndexInput = document.getElementById("tamper-index");
    this.tamperDataInput = document.getElementById("tamper-data");

    // Toast
    this.toast = document.getElementById("toast");
  }

  attachEventListeners() {
    // Mining
    this.mineBtn.addEventListener("click", () => this.mineBlock());
    this.blockDataInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        this.mineBlock();
      }
    });

    // Settings
    this.difficultySelect.addEventListener("input", (e) => {
      this.currentDifficultySpan.textContent = e.target.value;
    });
    this.updateDifficultyBtn.addEventListener("click", () =>
      this.updateDifficulty(),
    );

    // Actions
    this.validateBtn.addEventListener("click", () => this.validateChain());
    this.tamperBtn.addEventListener("click", () => this.showTamperModal());
    this.refreshBtn.addEventListener("click", () => this.loadBlockchain());

    // Modal
    this.closeModal.addEventListener("click", () => this.hideTamperModal());
    this.cancelTamper.addEventListener("click", () => this.hideTamperModal());
    this.confirmTamper.addEventListener("click", () => this.tamperBlock());
    this.tamperModal
      .querySelector(".modal-overlay")
      .addEventListener("click", () => this.hideTamperModal());
  }

  async loadBlockchain() {
    try {
      const response = await fetch("/api/chain");
      const data = await response.json();

      this.renderBlockchain(data.chain);
      this.updateStats();
    } catch (error) {
      this.showToast("Failed to load blockchain", "error");
      console.error("Error loading blockchain:", error);
    }
  }

  renderBlockchain(chain) {
    this.blockchainContainer.innerHTML = "";

    chain.forEach((block, index) => {
      const blockElement = this.createBlockElement(block, index === 0);
      this.blockchainContainer.appendChild(blockElement);

      // Animate blocks on load
      setTimeout(() => {
        blockElement.style.animationDelay = `${index * 0.1}s`;
      }, 10);
    });

    // Update block count
    this.blockCountSpan.textContent = chain.length;
  }

  createBlockElement(block, isGenesis = false) {
    const blockDiv = document.createElement("div");
    blockDiv.className = `block ${isGenesis ? "genesis" : ""}`;

    blockDiv.innerHTML = `
            <div class="block-header">
                <div class="block-title">${isGenesis ? "🔐 Genesis Block" : "📦 Block"}</div>
                <div class="block-index">#${block.index}</div>
            </div>
            
            <div class="block-field">
                <span class="block-label">Timestamp</span>
                <span class="block-value">${block.datetime}</span>
            </div>
            
            <div class="block-field">
                <span class="block-label">Data</span>
                <span class="block-value block-data">${this.truncateString(block.data, 50)}</span>
            </div>
            
            <div class="block-field">
                <span class="block-label">Hash</span>
                <span class="block-value block-hash">${this.truncateHash(block.hash)}</span>
            </div>
            
            <div class="block-field">
                <span class="block-label">Previous Hash</span>
                <span class="block-value block-hash">${this.truncateHash(block.previous_hash)}</span>
            </div>
            
            <div class="block-field">
                <span class="block-label">Nonce</span>
                <span class="block-value block-nonce">${block.nonce.toLocaleString()}</span>
            </div>
        `;

    // Add connector if not the last block
    if (block.index < 100) {
      // Arbitrary limit for display
      const connector = document.createElement("div");
      connector.className = "block-connector";
      blockDiv.appendChild(connector);
    }

    return blockDiv;
  }

  async mineBlock() {
    const data = this.blockDataInput.value.trim();

    if (!data) {
      this.showToast("Please enter transaction data", "error");
      return;
    }

    // Disable button and show mining status
    this.mineBtn.disabled = true;
    this.miningStatus.style.display = "block";
    this.miningResult.style.display = "none";

    try {
      const response = await fetch("/api/mine", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ data }),
      });

      const result = await response.json();

      if (result.success) {
        // Show mining result
        this.miningResult.innerHTML = `
                    <p><strong>⛏️ Block Mined Successfully!</strong></p>
                    <p>Mining Time: <strong>${result.mining_time}s</strong></p>
                    <p>Attempts: <strong>${result.attempts.toLocaleString()}</strong></p>
                    <p>Block Hash: <strong>${this.truncateHash(result.block.hash)}</strong></p>
                `;
        this.miningResult.style.display = "block";

        // Clear input
        this.blockDataInput.value = "";

        // Reload blockchain
        await this.loadBlockchain();

        // Scroll to the new block
        this.blockchainContainer.scrollLeft =
          this.blockchainContainer.scrollWidth;

        this.showToast("Block mined and added to chain!", "success");
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      this.showToast("Mining failed: " + error.message, "error");
      console.error("Mining error:", error);
    } finally {
      this.mineBtn.disabled = false;
      this.miningStatus.style.display = "none";
    }
  }

  async updateDifficulty() {
    const difficulty = parseInt(this.difficultySelect.value);

    try {
      const response = await fetch("/api/difficulty", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ difficulty }),
      });

      const result = await response.json();

      if (result.success) {
        this.difficultySpan.textContent = difficulty;
        this.showToast(`Difficulty updated to ${difficulty}`, "success");
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      this.showToast("Failed to update difficulty", "error");
      console.error("Difficulty update error:", error);
    }
  }

  async validateChain() {
    this.validateBtn.disabled = true;

    try {
      const response = await fetch("/api/validate");
      const result = await response.json();

      // Update status badge
      const statusBadge = this.chainStatusSpan;
      if (result.is_valid) {
        statusBadge.className = "stat-value status-badge";
        statusBadge.innerHTML = '<span class="status-dot"></span>Valid';
        this.showToast("Blockchain is valid! ✓", "success");
      } else {
        statusBadge.className = "stat-value status-badge invalid";
        statusBadge.innerHTML = '<span class="status-dot"></span>Invalid';
        this.showToast("Blockchain is invalid: " + result.message, "error");
      }
    } catch (error) {
      this.showToast("Validation failed", "error");
      console.error("Validation error:", error);
    } finally {
      this.validateBtn.disabled = false;
    }
  }

  showTamperModal() {
    this.tamperModal.classList.add("show");
  }

  hideTamperModal() {
    this.tamperModal.classList.remove("show");
    this.tamperIndexInput.value = "";
    this.tamperDataInput.value = "";
  }

  async tamperBlock() {
    const index = parseInt(this.tamperIndexInput.value);
    const data = this.tamperDataInput.value;

    if (isNaN(index) || !data) {
      this.showToast("Please enter valid block index and data", "error");
      return;
    }

    try {
      const response = await fetch("/api/tamper", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ index, data }),
      });

      const result = await response.json();

      if (result.success) {
        this.hideTamperModal();
        await this.loadBlockchain();
        await this.validateChain();
        this.showToast("Block tampered! Chain is now invalid.", "error");
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      this.showToast("Tampering failed: " + error.message, "error");
      console.error("Tampering error:", error);
    }
  }

  async updateStats() {
    try {
      const response = await fetch("/api/stats");
      const stats = await response.json();

      this.totalAttemptsSpan.textContent = `${stats.total_mining_attempts.toLocaleString()} total mining attempts`;
    } catch (error) {
      console.error("Stats error:", error);
    }
  }

  showToast(message, type = "success") {
    const toast = this.toast;
    const icon = type === "success" ? "✓" : "✗";

    toast.className = `toast ${type}`;
    toast.querySelector(".toast-icon").textContent = icon;
    toast.querySelector(".toast-message").textContent = message;

    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 4000);
  }

  truncateHash(hash) {
    if (hash.length <= 16) return hash;
    return `${hash.substring(0, 8)}...${hash.substring(hash.length - 8)}`;
  }

  truncateString(str, maxLength) {
    if (str.length <= maxLength) return str;
    return str.substring(0, maxLength) + "...";
  }

  startAutoRefresh() {
    // Auto-refresh stats every 30 seconds
    setInterval(() => {
      this.updateStats();
    }, 30000);
  }
}

// Initialize app when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new BlockchainApp();
});
