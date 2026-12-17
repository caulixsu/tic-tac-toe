const cells = [...document.querySelectorAll('.cell')];
const status = document.querySelector('#status');
const resetButton = document.querySelector('#reset');
const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

let board;
let currentPlayer;
let gameOver;

function resetGame() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  gameOver = false;
  status.textContent = "Player X's turn";
  cells.forEach((cell, index) => {
    cell.textContent = '';
    cell.classList.remove('o', 'win');
    cell.disabled = false;
    cell.setAttribute('aria-label', `Row ${Math.floor(index / 3) + 1}, column ${index % 3 + 1}`);
  });
}

function playMove(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);
  if (gameOver || board[index]) return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.toggle('o', currentPlayer === 'O');
  cell.disabled = true;
  cell.setAttribute('aria-label', `${cell.getAttribute('aria-label')}, ${currentPlayer}`);

  const winningLine = winningLines.find(line => line.every(i => board[i] === currentPlayer));
  if (winningLine) {
    gameOver = true;
    status.textContent = `Player ${currentPlayer} wins! 🎉`;
    winningLine.forEach(i => cells[i].classList.add('win'));
  } else if (board.every(Boolean)) {
    gameOver = true;
    status.textContent = "It's a draw!";
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    status.textContent = `Player ${currentPlayer}'s turn`;
  }
  if (gameOver) cells.forEach(c => { c.disabled = true; });
}

cells.forEach(cell => cell.addEventListener('click', playMove));
resetButton.addEventListener('click', resetGame);
resetGame();
