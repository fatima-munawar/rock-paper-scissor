let uScore = 0;
let cScore = 0;
let uScorePara = document.querySelector("#u-score")
let cScorePara = document.querySelector("#c-score")
let msg = document.querySelector("#msg");
let choices = document.querySelectorAll(".choice");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const ranIdx = Math.floor(Math.random() * 3);
    return options[ranIdx];
}

const gameDraw = () => {
    msg.style.backgroundColor = "Black";
}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin){
        uScore++;
        uScorePara.innerText = uScore;
        msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "Green";
    }
    else{
        cScore++;
        cScorePara.innerText = cScore;
        msg.innerText = `You Lost! Computer ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "Red";
    }
}

const playGame = (userChoice) => {
    const compChoice = genCompChoice();

    if(userChoice === compChoice){
        gameDraw();
        msg.innerText = "Game was Draw! Play Again."
    }else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = compChoice === "scissors" ? true : false;
        }
        else if(userChoice === "paper"){
            userWin = compChoice === "rock" ? true : false;
        }
        else{
            userWin = compChoice === "paper" ? true : false;
        }
        showWinner(userWin, userChoice, compChoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})