let standardise=string=>`${string[0].toUpperCase()}${string.slice(1)}`;
let getHumanChoice=()=>prompt('Rock, Paper, or Scissors?');


function getComputerChoice(){
    const rock = Math.random();
    const paper = Math.random();
    const scissors = Math.random();
    let max = Math.max(rock,paper,scissors);
    let choice= (max==rock) ? 'rock': 
                max==paper ? 'paper': 'scissors';
    return choice;
    
}

function playGame(){
    let humanScore = 0;
    let computerScore = 0;
    function playRound(humanChoice, computerChoice){
        console.log(`You: ${humanChoice}`);
        console.log(`Computer: ${computerChoice}`);
        const win = `You win! ${standardise(humanChoice)} beats ${standardise(computerChoice)}.`;
        const lose = `You lose! ${standardise(computerChoice)} beats ${standardise(humanChoice)}.`;  
        if (humanChoice!=computerChoice){
            let result= (humanChoice=='rock'&&computerChoice=='paper'||
                        humanChoice=='paper'&&computerChoice=='scissors'||
                        humanChoice=='scissors'&&computerChoice=='rock') ? lose: win;
            let score = (result==win) ? humanScore++:computerScore++;
            return result;
        }else{
            return "It's a draw!";
        }
    }
    for (i=0; i<5; i++){
        console.log(`Round ${i+1}`);
        console.log(playRound(getHumanChoice().toLowerCase(),getComputerChoice()))
    };      
    let score = `Scoreboard\nYou: ${humanScore}\nComputer: ${computerScore}`  
    console.log(score)
    let winner = humanScore>computerScore ? 'You win!': 
                humanScore<computerScore ? 'You lose!':"It's a draw!";
    return winner;
}

console.log(playGame());