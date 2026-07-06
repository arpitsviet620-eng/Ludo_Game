// ==================== GAME CLASSES ====================

const BOARD_PATH = [
  // Red starting at 0
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
  // Green starting at 13
  13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25,
  // Yellow starting at 26
  26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38,
  // Blue starting at 39
  39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51
];

class Player {
  constructor(name, color, index) {
    this.name = name;
    this.color = color;
    this.index = index;
    this.pieces = [
      { position: -1, inHome: true, homeIndex: 0 },
      { position: -1, inHome: true, homeIndex: 1 },
      { position: -1, inHome: true, homeIndex: 2 },
      { position: -1, inHome: true, homeIndex: 3 }
    ];
    this.finished = 0;
  }

  canMove(diceValue) {
    if (diceValue === 6) return true;
    return this.pieces.some(p => !p.inHome && p.position < 51);
  }

  getValidMoves(diceValue) {
    return this.pieces
      .map((piece, idx) => ({ idx, piece }))
      .filter(({ piece }) => {
        if (piece.inHome && diceValue !== 6) return false;
        if (piece.position >= 51) return false;
        return true;
      });
  }

  movePiece(pieceIndex, diceValue) {
    const piece = this.pieces[pieceIndex];
    
    if (piece.inHome && diceValue === 6) {
      piece.inHome = false;
      // Starting positions for each player
      const startPositions = [0, 13, 26, 39]; // Red, Green, Yellow, Blue
      piece.position = startPositions[this.index];
      return true;
    }
    
    if (!piece.inHome && piece.position < 51) {
      piece.position += diceValue;
      if (piece.position >= 51) {
        piece.position = 51;
        this.finished++;
      }
      return true;
    }
    return false;
  }

  hasWon() {
    return this.finished === 4;
  }
}

class GameBoard {
  constructor() {
    this.domBoard = document.querySelector(".board");
    this.createBoard();
  }

  createBoard() {
    const boardHTML = `
      <div class="ludo-container">
        <!-- RED HOME (Top Left) -->
        <div class="home-area red-home">
          <div class="home-label">RED</div>
          <div class="home-slots">
            <div class="home-slot" id="home-0-0"></div>
            <div class="home-slot" id="home-0-1"></div>
            <div class="home-slot" id="home-0-2"></div>
            <div class="home-slot" id="home-0-3"></div>
          </div>
        </div>

        <!-- GREEN HOME (Top Right) -->
        <div class="home-area green-home">
          <div class="home-label">GREEN</div>
          <div class="home-slots">
            <div class="home-slot" id="home-1-0"></div>
            <div class="home-slot" id="home-1-1"></div>
            <div class="home-slot" id="home-1-2"></div>
            <div class="home-slot" id="home-1-3"></div>
          </div>
        </div>

        <!-- CENTER BOARD -->
        <div class="center-board">
          ${this.generateCenterBoard()}
        </div>

        <!-- YELLOW HOME (Bottom Left) -->
        <div class="home-area yellow-home">
          <div class="home-label">YELLOW</div>
          <div class="home-slots">
            <div class="home-slot" id="home-2-0"></div>
            <div class="home-slot" id="home-2-1"></div>
            <div class="home-slot" id="home-2-2"></div>
            <div class="home-slot" id="home-2-3"></div>
          </div>
        </div>

        <!-- BLUE HOME (Bottom Right) -->
        <div class="home-area blue-home">
          <div class="home-label">BLUE</div>
          <div class="home-slots">
            <div class="home-slot" id="home-3-0"></div>
            <div class="home-slot" id="home-3-1"></div>
            <div class="home-slot" id="home-3-2"></div>
            <div class="home-slot" id="home-3-3"></div>
          </div>
        </div>
      </div>
    `;
    this.domBoard.innerHTML = boardHTML;
  }

  generateCenterBoard() {
    let html = '';
    
    // Ludo board - 52 cells (0-51), no duplicates
    // Red: 0-12 (top), Green: 13-25 (right), Yellow: 26-38 (bottom), Blue: 39-51 (left)
    const board = [
      // Top rows - RED PATH
      ['E', 'E', 'E', 'E', '0', '1', '2', 'E', 'E', 'E', 'E', '13', '14'],
      ['E', 'E', 'E', 'E', '12', 'S', '3', 'E', 'E', 'E', 'E', '24', '15'],
      ['E', 'E', 'E', 'E', '11', 'S', '4', 'E', 'E', 'E', 'E', '23', '16'],
      // Middle-left to middle-right
      ['38', '37', '36', '35', '10', 'S', '5', '6', '7', '8', '9', '22', '17'],
      // Center with sides
      ['27', 'S', '26', '34', 'X', 'X', 'X', 'X', 'X', 'X', 'X', '21', '18'],
      ['28', 'S', '25', '33', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'S', '19'],
      // Bottom rows - continuing all players
      ['29', '30', '31', '32', '24', '23', '22', '21', '20', '50', '51', '20', '20'],
      // Center continuation
      ['E', 'E', 'E', 'E', 'X', 'X', 'X', 'X', 'X', 'X', 'X', 'E', 'E'],
      // Blue bottom section
      ['E', 'E', 'E', 'E', '47', '46', '45', 'E', 'E', 'E', 'E', 'E', 'E'],
      ['39', '40', '41', '42', '48', 'S', '44', 'E', 'E', 'E', 'E', 'E', 'E'],
      ['E', 'S', 'E', 'E', '49', 'S', '43', 'E', 'E', 'E', 'E', 'E', 'E'],
      ['E', 'S', 'E', 'E', 'E', 'X', 'X', 'E', 'E', 'E', 'E', 'E', 'E'],
      ['E', 'E', 'E', 'E', 'E', 'X', 'X', 'E', 'E', 'E', 'E', 'E', 'E'],
    ];

    const addedCells = new Set();
    board.forEach((row) => {
      row.forEach((cell) => {
        if (cell === 'E') {
          html += `<div class="board-cell empty"></div>`;
        } else if (cell === 'X') {
          html += `<div class="board-cell center"></div>`;
        } else if (cell === 'S') {
          html += `<div class="board-cell safe">✦</div>`;
        } else {
          const pos = parseInt(cell);
          if (!addedCells.has(pos)) {
            html += `<div class="board-cell" id="cell-${pos}"><span class="cell-num">${pos}</span></div>`;
            addedCells.add(pos);
          } else {
            html += `<div class="board-cell empty"></div>`;
          }
        }
      });
    });
    
    return html;
  }

  renderPieces(players) {
    // Clear all tokens
    document.querySelectorAll(".home-slot").forEach(slot => slot.innerHTML = "");
    document.querySelectorAll(".board-cell[id*='cell-']").forEach(cell => {
      const children = Array.from(cell.children);
      children.forEach(child => {
        if (child.classList.contains('token')) child.remove();
      });
    });

    players.forEach(player => {
      player.pieces.forEach((piece, idx) => {
        const token = document.createElement("div");
        token.classList.add("token", player.color);
        
        if (piece.inHome) {
          const homeSlot = document.getElementById(`home-${player.index}-${idx}`);
          if (homeSlot) homeSlot.appendChild(token);
        } else if (piece.position < 52) {
          const cell = document.getElementById(`cell-${piece.position}`);
          if (cell) cell.appendChild(token);
        }
      });
    });
  }
}

class LudoGame {
  constructor() {
    this.players = [
      new Player("Red", "red", 0),
      new Player("Green", "green", 1),
      new Player("Blue", "blue", 2),
      new Player("Yellow", "yellow", 3)
    ];
    this.board = new GameBoard();
    this.currentPlayerIndex = 0;
    this.diceValue = 0;
    this.gameActive = true;
    this.selectedPiece = null;

    this.setupUI();
    this.render();
  }

  setupUI() {
    this.diceText = document.getElementById("dice");
    this.turnText = document.getElementById("turn");
    this.resultText = document.getElementById("result");
    this.rollBtn = document.getElementById("rollBtn");
    this.resetBtn = document.getElementById("resetBtn");

    this.rollBtn.onclick = () => this.rollDice();
    this.resetBtn.onclick = () => this.resetGame();
    this.updateTurnDisplay();
  }

  rollDice() {
    if (!this.gameActive) return;
    this.rollBtn.disabled = true;

    this.diceValue = Math.floor(Math.random() * 6) + 1;
    this.diceText.innerHTML = `🎲 ${this.diceValue}`;

    const currentPlayer = this.players[this.currentPlayerIndex];
    const validMoves = currentPlayer.getValidMoves(this.diceValue);

    setTimeout(() => {
      if (validMoves.length === 0) {
        this.resultText.innerHTML = `${currentPlayer.name} cannot move!`;
        if (this.diceValue !== 6) {
          setTimeout(() => this.nextTurn(), 1500);
        } else {
          this.resultText.innerHTML = `${currentPlayer.name} rolled a 6 but has no pieces!`;
          setTimeout(() => this.nextTurn(), 1500);
        }
      } else {
        // Move the first available piece
        const moveIdx = validMoves[0].idx;
        this.movePieceAuto(moveIdx);
      }
    }, 500);
  }

  movePieceAuto(pieceIndex) {
    const player = this.players[this.currentPlayerIndex];
    player.movePiece(pieceIndex, this.diceValue);

    this.render();

    if (player.hasWon()) {
      this.endGame(player);
      return;
    }

    if (this.diceValue === 6) {
      this.resultText.innerHTML = `🎊 ${player.name} rolled a 6! Roll again!`;
      setTimeout(() => {
        this.rollBtn.disabled = false;
      }, 800);
    } else {
      setTimeout(() => this.nextTurn(), 800);
    }
  }

  nextTurn() {
    this.currentPlayerIndex = (this.currentPlayerIndex + 1) % 4;
    this.diceValue = 0;
    this.updateTurnDisplay();
    this.resultText.innerHTML = "";
    this.rollBtn.disabled = false;
  }

  endGame(winner) {
    this.gameActive = false;
    this.resultText.innerHTML = `🎉 ${winner.name} Wins! 🎉`;
    this.rollBtn.disabled = true;
  }

  updateTurnDisplay() {
    const current = this.players[this.currentPlayerIndex];
    this.turnText.innerHTML = `<span class="${current.color}-text">${current.name}'s Turn</span>`;
  }

  render() {
    this.board.renderPieces(this.players);
  }

  resetGame() {
    this.players.forEach(p => {
      p.pieces = [
        { position: -1, inHome: true },
        { position: -1, inHome: true },
        { position: -1, inHome: true },
        { position: -1, inHome: true }
      ];
      p.finished = 0;
    });
    this.currentPlayerIndex = 0;
    this.gameActive = true;
    this.rollBtn.disabled = false;
    this.resultText.innerHTML = "";
    this.diceText.innerHTML = "🎲";
    this.updateTurnDisplay();
    this.render();
  }
}

// ==================== INITIALIZE GAME ====================
const game = new LudoGame();