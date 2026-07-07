const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");

const playerScoreDisplay = document.getElementById("playerScore");
const computerScoreDisplay = document.getElementById("computerScore");

const playerDisplay = document.getElementById("playerChoice");
const computerDisplay = document.getElementById("computerChoice");
const resultsDisplay = document.getElementById("results");

const choices = ["rock", "paper", "scissors"];

let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice) {
  const randomIndex = Math.floor(Math.random() * 3);
  const computerChoice = choices[randomIndex];

  playerDisplay.textContent = `Player: ${playerChoice}`;
  computerDisplay.textContent = `Computer: ${computerChoice}`;

  if (playerChoice === computerChoice) {
    resultsDisplay.textContent = "Result: It's a Tie! 🤝";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    playerScore++;
    resultsDisplay.textContent = "Result: You Win! 🎉";
  } else {
    computerScore++;
    resultsDisplay.textContent = "Result: You Lose! 😢";
  }

  playerScoreDisplay.textContent = `Player Score:${playerScore}`;
  computerScoreDisplay.textContent = `Computer Score:${computerScore}`;
}

rockBtn.addEventListener("click", () => playGame("rock"));
paperBtn.addEventListener("click", () => playGame("paper"));
scissorsBtn.addEventListener("click", () => playGame("scissors"));
