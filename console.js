console.log("Hello World")

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getComputerChoice() {
    const a = getRandomInt(3);
    if (a == 2) return "Scissor";
    if (a == 1) return "Paper";
    return "Rock"
}
function getHumanChoice() {
    const answer = prompt("Scissor, Paper or Rock?: ");
    return answer;
}

let humanScore = 0;
let computerScore = 0;


function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.trim().toLowerCase();
    humanChoice = humanChoice[0].toUpperCase() + humanChoice.slice(1);

    if (humanChoice === computerChoice) {
        console.log("Tie!");
        return;
    }
    const humanWins =
        (humanChoice === "Rock" && computerChoice === "Scissor") ||
        (humanChoice === "Paper" && computerChoice === "Rock") ||
        (humanChoice === "Scissor" && computerChoice === "Paper");

    if (humanWins) {
        humanScore++;
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);
    } else {
        computerScore++;
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
    }
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
        console.log(`Score: Human ${humanScore} - Computer ${computerScore}`);
    }

    if (humanScore > computerScore) {
        console.log(`You win the game! ${humanScore} - ${computerScore}`);
    } else if (computerScore > humanScore) {
        console.log(`You lose the game! ${humanScore} - ${computerScore}`);
    } else {
        console.log(`Game is a tie! ${humanScore} - ${computerScore}`);
    }
}


console.log(playGame());
