let playerDisplay=document.getElementById("playerDisplay");
let computerDisplay=document.getElementById("computerDisplay");
let resultDisplay=document.getElementById("resultDisplay");
let playerScoreDisplay=document.getElementById("playerScoreDisplay");
let computerScoreDisplay=document.getElementById("computerScoreDisplay");
let playerScore=0,computerScore=0;
const choices=["Rock","Paper","Scissor"]
function playGame(playerChoice){
    const computerChoice=choices[Math.floor(Math.random()*3)];
    let result=""
    if (playerChoice===computerChoice){
        result="It's a TIE!"
    }
    else{
        switch(playerChoice){
            case "Rock":
                result=(computerChoice==="Paper")?"You WIN":"You LOSE";
                break;
            case "Paper":
                result=(computerChoice==="Scissor")?"You WIN":"You LOSE";
                break;
            case "Scissor":
                result=(computerChoice==="Rock")?"You WIN":"You LOSE";
                break;
        }
    }
    playerDisplay.textContent="Player: "+playerChoice;
    computerDisplay.textContent="Computer: "+computerChoice;
    resultDisplay.textContent="Result: "+result;
    resultDisplay.classList.remove("red-text","green-text");
    switch(result){
        case "You WIN":
            resultDisplay.classList.add("green-text");
            playerScore+=1;
            playerScoreDisplay.textContent=playerScore;
            break;
        case "You LOSE":
            resultDisplay.classList.add("red-text");
            computerScore+=1;
            computerScoreDisplay.textContent=playerScore;
            break;
    }
}
function reset(){
    playerScore=0;
    playerScoreDisplay.textContent=playerScore;
    computerScore=0;
    computerScoreDisplay.textContent=playerScore;
    playerDisplay.textContent="Player: "
    computerDisplay.textContent="Computer: ";
    resultDisplay.innerHTML=`<span class=black-text>Result: </span> `;
}