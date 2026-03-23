const board = document.getElementById("board");
const statusText = document.getElementById("status");

let cells = [];
let currentPlayer = "X";
let gameActive = true;
let mode = "pvp";

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// Create board
function createBoard() {
  board.innerHTML = "";
  cells = [];

  for (let i = 0; i < 9; i++) {
    let cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = i;
    cell.addEventListener("click", handleClick);
    board.appendChild(cell);
    cells.push(cell);
  }
}

createBoard();

function handleClick(e) {
  const index = e.target.dataset.index;

  if (!gameActive || cells[index].textContent !== "") return;

  makeMove(index, currentPlayer);

  if (mode === "ai" && gameActive && currentPlayer === "O") {
    setTimeout(aiMove, 500);
  }
}

function makeMove(index, player) {
  cells[index].textContent = player;

  if (checkWin(player)) {
    statusText.textContent = `🎉 Player ${player} Wins!`;
    gameActive = false;
    return;
  }

  if (cells.every(cell => cell.textContent !== "")) {
    statusText.textContent = "🤝 Draw!";
    gameActive = false;
    return;
  }

  currentPlayer = player === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWin(player) {
  return winPatterns.some(pattern => {
    if (pattern.every(i => cells[i].textContent === player)) {
      pattern.forEach(i => cells[i].classList.add("winner"));
      return true;
    }
    return false;
  });
}

// AI Logic (simple smart)
function aiMove() {
  let empty = cells
    .map((cell, i) => cell.textContent === "" ? i : null)
    .filter(v => v !== null);

  let move = empty[Math.floor(Math.random() * empty.length)];
  makeMove(move, "O");
}

function resetGame() {
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's Turn";
  createBoard();
}

function setMode(selectedMode) {
  mode = selectedMode;
  resetGame();
}