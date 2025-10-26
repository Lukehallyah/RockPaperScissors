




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

/////////////////////////////////////////////////////////////////////////////////////////////

const rock=document.querySelector(".rock");
const paper=document.querySelector(".paper");
const scissors=document.querySelector(".scissors");




 
rock.addEventListener('click', (e)=>{
                                                 
                          let humanChoice='rock';
                          let computerChoice=getComputerChoice();                        
                          console.log(playRound(humanChoice,computerChoice));
                          pScore.textContent=humanScore;
                          cScore.textContent=computerScore;
                          console.log("You", humanScore, "Computer", computerScore);
                          if(computerScore===5){results.textContent="The Computer Wins!"}
                          if(humanScore===5){results.textContent="You Win!"};
                          if(humanScore===5||computerScore===5)return;     
});


paper.addEventListener('click', (e)=>{
                          
                          let humanChoice='paper';
                          let computerChoice=getComputerChoice();                          
                          console.log(playRound(humanChoice,computerChoice));
                          pScore.textContent=humanScore;
                          cScore.textContent=computerScore;
                          console.log("You", humanScore, "Computer", computerScore);
                          if(computerScore===5){results.textContent="The Computer Wins!"}
                          if(humanScore===5){results.textContent="You Win!"};
                          if(humanScore===5||computerScore===5)return;     
});



scissors.addEventListener('click', (e)=>{
                                           
                          let humanChoice='scissors';
                          let computerChoice=getComputerChoice();                          
                          console.log(playRound(humanChoice,computerChoice));
                          pScore.textContent=humanScore;
                          cScore.textContent=computerScore;
                          console.log("You", humanScore, "Computer", computerScore);
                          if(computerScore===5){results.textContent="The Computer Wins!"}
                          if(humanScore===5){results.textContent="You Win!"};
                          if(humanScore===5||computerScore===5)return;     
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

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
const pScore=document.querySelector('.pScore');
const cScore= document.querySelector('.cScore');
const results = document.querySelector('.results');


