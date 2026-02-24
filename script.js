let humanScore = 0;
let computerScore = 0;

function playGame() {
  while (true) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    console.log(`human: ${humanScore}, computer: ${computerScore}`);
    if (humanScore == 5) {
      alert("Human Wins the Game!");
      break;
    } else if (computerScore == 5) {
      alert("Computer Wins the Game!");
      break;
    }
  }
}

function getHumanChoice() {
  let choice = prompt("Rock, Paper, or Scissors?");
  let result = choice.toUpperCase();
  console.log(result, "human choice");
  return result;
}

function getComputerChoice() {
  let choices = ["ROCK", "PAPER", "SCISSORS"];
  let randomNum = Math.floor(Math.random() * (3 - 1 + 1));
  let computerChoice = choices[randomNum];
  console.log(computerChoice, "computer choice");
  return computerChoice;
}

playGame();

// function playRound(humanChoice, computerChoice) {
//   if (humanChoice == "ROCK" && computerChoice == "PAPER") {
//     console.log("computer wins the round");
//     computerScore++;
//   } else if (humanChoice == "ROCK" && computerChoice == "SCISSORS") {
//     console.log("human wins the round");
//     humanScore++;
//   } else if (humanChoice == "ROCK" && computerChoice == "ROCK") {
//     console.log("Its a tie. Do it again");
//   } else if (humanChoice == "PAPER" && computerChoice == "PAPER") {
//     console.log("Its a tie. Do it again");
//   } else if (humanChoice == "PAPER" && computerChoice == "SCISSORS") {
//     console.log("computer wins the round");
//     computerScore++;
//   } else if (humanChoice == "PAPER" && computerChoice == "ROCK") {
//     console.log("human wins the round");
//     humanScore++;
//   } else if (humanChoice == "SCISSORS" && computerChoice == "PAPER") {
//     console.log("human wins the round");
//     humanScore++;
//   } else if (humanChoice == "SCISSORS" && computerChoice == "SCISSORS") {
//     console.log("Its a tie. Do it again");
//   } else if (humanChoice == "SCISSORS" && computerChoice == "ROCK") {
//     console.log("computer wins the round");
//     computerScore++;
//   }
// }
function playRound(humanChoice, computerChoice) {
  switch (true) {
    case humanChoice == "ROCK" && computerChoice == "PAPER":
      console.log("computer wins the round");
      computerScore++;
      break;

    case humanChoice == "ROCK" && computerChoice == "SCISSORS":
      console.log("human wins the round");
      humanScore++;
      break;

    case humanChoice == "ROCK" && computerChoice == "ROCK":
      console.log("Its a tie. Do it again");
      break;

    case humanChoice == "PAPER" && computerChoice == "PAPER":
      console.log("Its a tie. Do it again");
      break;

    case humanChoice == "PAPER" && computerChoice == "SCISSORS":
      console.log("computer wins the round");
      computerScore++;
      break;

    case humanChoice == "PAPER" && computerChoice == "ROCK":
      console.log("human wins the round");
      humanScore++;
      break;
    case humanChoice == "SCISSORS" && computerChoice == "PAPER":
      console.log("human wins the round");
      humanScore++;

    case humanChoice == "SCISSORS" && computerChoice == "SCISSORS":
      console.log("Its a tie. Do it again");
      break;

    case humanChoice == "SCISSORS" && computerChoice == "ROCK":
      console.log("computer wins the round");
      computerScore++;
      break;
  }
}
