let cInput, hInput

function getComputerChoice() {
    cInput = Math.random();
    if(cInput < 0.33)
        return "rock"
    else if(cInput >= 0.33 && cInput < 0.67)
        return "paper"
    else
        return "scissor"
}

function getHumanChoice() {
    hInput = prompt("Please enter rock, paper or scissor").toLowerCase()
    return hInput  
}

let humanScore = 0, computerScore = 0

function playRound(humanChoice, computerChoice) {
    if(humanChoice == "rock" && computerChoice == "paper") {
        computerScore++; 
        console.log("You lose! Paper beats Rock");
    }
    else if (humanChoice == "rock" && computerChoice == "scissor") {
        humanScore++;
        console.log("You win! Rock beats Scissor");
    }
    else if (humanChoice == "paper" && computerChoice == "rock") {
        humanScore++;
        console.log("You win! Paper beats Rock");
    }
    else if(humanChoice == "paper" && computerChoice == "scissor") {
        computerScore++;
        console.log("You lose! Scissor beats Paper");
    }
    else if(humanChoice == "scissor" && computerChoice == "rock") {
        computerScore++;
         console.log("You lose! Rock beats Scissor");
    }
    else if(humanChoice == "scissor" && computerChoice == "paper") {
        humanScore++;
        console.log("You win! Scissor beats Paper");
    }
    else if(humanChoice == computerChoice) 
        console.log("Tie!");
    }

let computerSelection, humanSelection

function playGame() {
    computerSelection = getComputerChoice();
    humanSelection = getHumanChoice();
    playRound(humanSelection, computerSelection);
    console.log(computerScore)
    console.log(humanScore)
    computerSelection = getComputerChoice();
    humanSelection = getHumanChoice();
    playRound(humanSelection, computerSelection);
    console.log(computerScore)
    console.log(humanScore)
    computerSelection = getComputerChoice();
    humanSelection = getHumanChoice();
    playRound(humanSelection, computerSelection);
    console.log(computerScore)
    console.log(humanScore)
    computerSelection = getComputerChoice();
    humanSelection = getHumanChoice();
    playRound(humanSelection, computerSelection);
    console.log(computerScore)
    console.log(humanScore)
    computerSelection = getComputerChoice();
    humanSelection = getHumanChoice();
    playRound(humanSelection, computerSelection);
    console.log(computerScore)
    console.log(humanScore)
}

playGame();

if(humanScore > computerScore)
    console.log("You won!");
else if(computerScore > humanScore)
    console.log("Computer won!");
else if(computerScore == humanScore)
    console.log("Draw!");





