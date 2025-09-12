function getComputerChoice(){
  let result= Math.random();
  if (result<0.34){
    return "rock";
  }
  else if(result<0.67){
    return "paper"
  }
  else {
    return "scissors"
  }
}


function getHumanChoice(){
   let result=window.prompt("Choose rock, paper, or scissors");
  return result
}

let humanScore=0;
let computerScore=0;


function playRound(humanChoice,computerChoice){
  humanChoice=humanChoice.toLowerCase();
 
  if (humanChoice===computerChoice){
      return "Whoa it's a tie!"
  } 
  else if (humanChoice==="rock" && computerChoice==="scissors"||humanChoice==="scissors" && computerChoice==="paper"||humanChoice==="paper" && computerChoice==="rock"){
    humanScore++;
    return "You win!";
  }
  
   else{
    computerScore++;
    return "You lose sucka!"
  }
}
for(let i=0; i<5; i++){
   let humanChoice=getHumanChoice();
   let computerChoice=getComputerChoice();
   console.log(playRound(humanChoice,computerChoice));
   console.log("You", humanScore, "Computer", computerScore);


}
