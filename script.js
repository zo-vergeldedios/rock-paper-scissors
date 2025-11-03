console.log("Rock Paper Scissors");

//Get the selection of human - done
//Get the selection of computer - done
//Compare the selection of human and computer - done
//Output the winner and increment the score. - done
//Get a new selection for human and computer after each round
//Repeat the cycle until one of the scores reaches 5. - done

function getHumanChoice() {
  let answer = prompt("Rock, Paper or Scissors?");
  return answer;
}

function getComputerChoice() {
  let result = ["rock", "paper", "scissors"];
  let randomNum = Math.floor(Math.random() * 3);
  return result[randomNum];
}

// console.log(getHumanChoice());

// playRound(humanSelection, computerSelection);

function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  while (humanScore < 5 && computerScore < 5) {
    const humanSelection = getHumanChoice().toUpperCase();
    const computerSelection = getComputerChoice().toUpperCase();
    playRound(humanSelection, computerSelection);
  }
  function playRound(humanChoice, computerChoice) {
    if (humanChoice == "ROCK" && computerChoice == "ROCK") {
      alert("It's a tie");
      console.log(
        `Human Picked: ${humanChoice} and Computer Picked:${computerChoice}`
      );
      console.log("It's a tie");
      console.log(`Human: ${humanScore} Vs: Computer:${computerScore}`);
      // playRound(humanSelection, computerSelection);
    } else if (humanChoice == "ROCK" && computerChoice == "SCISSORS") {
      alert("Human Wins!");
      console.log(
        `Human Picked: ${humanChoice} and Computer Picked:${computerChoice}`
      );
      humanScore++;
      console.log(`Human: ${humanScore} Vs: Computer:${computerScore}`);
      // playRound(humanSelection, computerSelection);
    } else if (humanChoice == "ROCK" && computerChoice == "PAPER") {
      alert("Computer Wins");
      console.log(
        `Human Picked: ${humanChoice} and Computer Picked:${computerChoice}`
      );
      console.log("Computer Wins");
      computerScore++;
      console.log(`Human: ${humanScore} Vs: Computer:${computerScore}`);
      // playRound(humanSelection, computerSelection);
    } else if (humanChoice == "PAPER" && computerChoice == "ROCK") {
      alert("Human Wins!");
      console.log(
        `Human Picked: ${humanChoice} and Computer Picked:${computerChoice}`
      );
      console.log("Human Wins!");
      humanScore++;
      console.log(`Human: ${humanScore} Vs: Computer:${computerScore}`);
      // playRound(humanSelection, computerSelection);
    } else if (humanChoice == "PAPER" && computerChoice == "SCISSORS") {
      alert("Computer Wins");
      console.log(
        `Human Picked: ${humanChoice} and Computer Picked:${computerChoice}`
      );
      console.log("Computer Wins");
      computerScore++;
      console.log(`Human: ${humanScore} Vs: Computer:${computerScore}`);
      // playRound(humanSelection, computerSelection);
    } else if (humanChoice == "PAPER" && computerChoice == "PAPER") {
      alert("It's a tie");
      console.log("It's a tie");
      // playRound(humanSelection, computerSelection);
    } else if (humanChoice == "SCISSORS" && computerChoice == "ROCK") {
      alert("Computer Wins");
      console.log(
        `Human Picked: ${humanChoice} and Computer Picked:${computerChoice}`
      );
      console.log("Computer Wins");
      computerScore++;
      console.log(`Human: ${humanScore} Vs: Computer:${computerScore}`);
      // playRound(humanSelection, computerSelection);
    } else if (humanChoice == "SCISSORS" && computerChoice == "SCISSORS") {
      alert("It's a tie");
      console.log(
        `Human Picked: ${humanChoice} and Computer Picked:${computerChoice}`
      );
      console.log("It's a tie");
      console.log(`Human: ${humanScore} Vs: Computer:${computerScore}`);
      // playRound(humanSelection, computerSelection);
    } else if (humanChoice == "SCISSORS" && computerChoice == "PAPER") {
      alert("Human Wins!");
      console.log(
        `Human Picked: ${humanChoice} and Computer Picked:${computerChoice}`
      );
      console.log("Human Wins!");
      humanScore++;
      console.log(`Human: ${humanScore} Vs: Computer:${computerScore}`);
      // playRound(humanSelection, computerSelection);
    }
  }
}

playGame();

// function secondSolution() {
//   let randomNum = Math.random();
//   console.log(randomNum);

//   if (randomNum < 1 / 3) {
//     return "rock";
//   } else if (randomNum < 2 / 3) {
//     return "paper";
//   } else return "scissors";
// }
