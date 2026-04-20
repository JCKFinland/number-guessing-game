// ===============================
// Game State Variables
// ===============================
let randomNumber;
let attempts = 0;
let maxNumber = 50; // default medium

// DOM elements
const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const resetBtn = document.getElementById("resetBtn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");
const difficultySelect = document.getElementById("difficulty");

// ===============================
// Generate random number
// ===============================
function generateNumber() {
  randomNumber = Math.floor(Math.random() * maxNumber) + 1;
  console.log("Debug (hidden number):", randomNumber);
}

// ===============================
// Set difficulty
// ===============================
function setDifficulty() {
  const level = difficultySelect.value;

  if (level === "easy") {
    maxNumber = 10;
  } else if (level === "medium") {
    maxNumber = 50;
  } else {
    maxNumber = 100;
  }

  resetGame(); // restart when difficulty changes
}

// ===============================
// Handle guess
// ===============================
function checkGuess() {
  const userGuess = Number(guessInput.value);

  if (!userGuess) {
    message.textContent = "Please enter a valid number!";
    return;
  }

  attempts++;
  attemptsText.textContent = `Attempts: ${attempts}`;

  // Clear previous styles (if any)
  message.classList.remove("success", "error");

  // ===============================
  // Core game logic (conditionals)
  // ===============================
  if (userGuess === randomNumber) {
    message.textContent = `🎉 Correct! You guessed it in ${attempts} attempts.`;
    message.classList.add("success");
  } else if (userGuess > randomNumber) {
    message.textContent = "📉 Too high! Try again.";
    message.classList.add("error");
  } else {
    message.textContent = "📈 Too low! Try again.";
    message.classList.add("error");
  }

  guessInput.value = "";
}

// ===============================
// Reset game
// ===============================
function resetGame() {
  attempts = 0;
  attemptsText.textContent = "Attempts: 0";
  message.textContent = "Guess a number!";
  message.classList.remove("success", "error");
  guessInput.value = "";
  generateNumber();
}

// ===============================
// Event Listeners
// ===============================
guessBtn.addEventListener("click", checkGuess);
resetBtn.addEventListener("click", resetGame);
difficultySelect.addEventListener("change", setDifficulty);

// ===============================
// Start game initially
// ===============================
generateNumber();
