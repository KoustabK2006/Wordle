/* Game state, DOM updates, and event handling */

/* Auto-bloom animation for the Lotus logo */
const logo = document.querySelector(".logo");
const BLOOM_MS = 10000;
const UNBLOOM_MS = 4000;

function cycleBloom(shouldBloom) {
  if (!logo) return;
  logo.classList.toggle("bloomed", shouldBloom);
  setTimeout(
    () => cycleBloom(!shouldBloom),
    shouldBloom ? BLOOM_MS : UNBLOOM_MS
  );
}

setTimeout(() => cycleBloom(true), UNBLOOM_MS);

/* Single game state object */
const gameState = {
  length: 5,
  maxGuesses: 6,
  secret: "",
  currentRow: 0,
  currentGuess: "",
  keyStatus: {},
  isOver: false
};

/* Cached DOM elements */
const startPanel = document.getElementById("start-panel");
const gameScreen = document.getElementById("game-screen");
const lengthOptions = document.getElementById("length-options");
const difficultyOptions = document.getElementById("difficulty-options");
const startBtn = document.getElementById("start-btn");
const startMessage = document.getElementById("start-message");
const gameInfo = document.getElementById("game-info");
const backBtn = document.getElementById("back-btn");
const boardEl = document.getElementById("board");
const gameMessage = document.getElementById("game-message");
const gameOverActions = document.getElementById("game-over-actions");
const playAgainBtn = document.getElementById("play-again-btn");
const keyboardEl = document.getElementById("keyboard");

function getWordList(length) {
  if (length === 4) return WORDS_4;
  if (length === 6) return WORDS_6;
  return WORDS_5;
}

function getDifficultyName(maxGuesses) {
  if (maxGuesses === 7) return "Easy";
  if (maxGuesses === 5) return "Hard";
  return "Medium";
}

function updateGameInfo() {
  const guessesLeft = gameState.maxGuesses - gameState.currentRow;
  const label = getDifficultyName(gameState.maxGuesses);
  gameInfo.textContent =
    gameState.length + " Letters \u00b7 " + label + " \u00b7 " + guessesLeft + " left";
}

function renderBoard() {
  boardEl.textContent = "";
  boardEl.style.setProperty("--cols", gameState.length);
  boardEl.style.setProperty("--rows", gameState.maxGuesses);

  for (let r = 0; r < gameState.maxGuesses; r++) {
    const row = document.createElement("div");
    row.className = "board-row";

    for (let c = 0; c < gameState.length; c++) {
      const tile = document.createElement("div");
      tile.className = "tile";
      row.appendChild(tile);
    }

    boardEl.appendChild(row);
  }
}

function setSelectedButton(container, targetBtn) {
  const buttons = container.querySelectorAll(".option-btn");
  for (let i = 0; i < buttons.length; i++) {
    const isMatch = buttons[i] === targetBtn;
    buttons[i].classList.toggle("selected", isMatch);
    buttons[i].setAttribute("aria-pressed", isMatch ? "true" : "false");
  }
}

function startGame() {
  const chosen = pickWord(getWordList(gameState.length), gameState.length);
  if (!chosen) {
    startMessage.textContent =
      "No " + gameState.length + "-letter words added yet.";
    return;
  }

  gameState.secret = chosen;
  gameState.currentRow = 0;
  gameState.currentGuess = "";
  gameState.keyStatus = {};
  gameState.isOver = false;

  startMessage.textContent = "";
  gameMessage.textContent = "";
  gameOverActions.hidden = true;
  startPanel.hidden = true;
  gameScreen.hidden = false;

  updateGameInfo();
  renderBoard();
}

function backToMenu() {
  gameScreen.hidden = true;
  startPanel.hidden = false;
  startMessage.textContent = "";
  gameMessage.textContent = "";
}

/* Attach event listeners once on page load */
lengthOptions.addEventListener("click", (e) => {
  const btn = e.target.closest(".option-btn");
  if (!btn) return;
  gameState.length = Number(btn.dataset.length);
  setSelectedButton(lengthOptions, btn);
  startMessage.textContent = "";
});

difficultyOptions.addEventListener("click", (e) => {
  const btn = e.target.closest(".option-btn");
  if (!btn) return;
  gameState.maxGuesses = Number(btn.dataset.guesses);
  setSelectedButton(difficultyOptions, btn);
  startMessage.textContent = "";
});

startBtn.addEventListener("click", startGame);
backBtn.addEventListener("click", backToMenu);
playAgainBtn.addEventListener("click", startGame);
