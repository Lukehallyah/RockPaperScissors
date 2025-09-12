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
