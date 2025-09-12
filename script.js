function getComputerChoice(){
    let result= Math.random();
    if (result<0.34){
        return "rock"
    }
    else if(result<0.67){
        return "paper"
    }
    else {return "scissors"}
}

console.log(getComputerChoice());


function getHumanChoice(){
    let result=window.prompt("Choose rock, paper, or scissors");
    return result
}
console.log(getHumanChoice());


let humanScore=0;
let computerScore=0;

let humanChoice=getHumanChoice();
let computerChoice=getComputerChoice();

function playRound(humanChoice,computerChoice){
    humanChoice=humanChoice.toLowerCase();
    if (humanChoice===computerChoice){
        return "Whoa it's a tie!"
    }
    else if(humanChoice==="rock" && computerChoice==="scissors"|| 
        humanChoice==="paper" && computerChoice==="rock"|| 
        humanChoice==="scissors" && computerChoice==="paper"){
            humanScore++;
            return "You Win!"
        }
    else {
        computerScore++;
        return "You Lose!"}
}

console.log(playRound(humanChoice,computerChoice));
console.log("You", humanScore, "Computer", computerScore);