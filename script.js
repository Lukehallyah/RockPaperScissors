//getComputerChoice can stay. It's logic is sound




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

//getHumanChoice is going to have to change. No need for a window when you have buttons.

const rock=document.querySelector(".rock");
const paper=document.querySelector(".paper");
const scissors=document.querySelector(".scissors");




 
rock.addEventListener('click', (e)=>{
                          let humanChoice='rock';
                          let computerChoice=getComputerChoice();
                          console.log(playRound(humanChoice,computerChoice));
                          console.log("You", humanScore, "Computer", computerScore);
});


paper.addEventListener('click', (e)=>{
                          let humanChoice='paper';
                          let computerChoice=getComputerChoice();
                          console.log(playRound(humanChoice,computerChoice));
                          console.log("You", humanScore, "Computer", computerScore);
});



scissors.addEventListener('click', (e)=>{
                          let humanChoice='scissors';
                          let computerChoice=getComputerChoice();
                          console.log(playRound(humanChoice,computerChoice));
                          console.log("You", humanScore, "Computer", computerScore);
});







//////////////////////////////////////////////////////////////////////////////////////////////////////////

let humanScore=0;
let computerScore=0;


function playRound(humanChoice,computerChoice){
 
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
};




