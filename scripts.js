let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");

const msg = document.querySelector(".msg");

const userScoreBoard = document.querySelector("#user-score");
const compScoreBoard = document.querySelector("#comp-score");
const bigEmoji = document.getElementById("big-emoji");

function showBurstEmoji(emoji) {
    // Show big emoji in center
    bigEmoji.innerText = emoji;
    bigEmoji.style.opacity = "1";
    bigEmoji.style.transform = "translate(-50%, -50%) scale(1)";

    // After short delay, burst it
    setTimeout(() => {
        bigEmoji.style.opacity = "0";
        bigEmoji.style.transform = "translate(-50%, -50%) scale(0)";
        
        // Create burst particles
        for (let i = 0; i < 20; i++) {
            const span = document.createElement("span");
            span.classList.add("burst-emoji");
            span.innerText = emoji;

            // Start position (center of screen)
            span.style.left = window.innerWidth / 2 + "px";
            span.style.top = window.innerHeight / 2 + "px";

            // Random burst direction
            const angle = Math.random() * Math.PI * 2;
            const distance = 150 + Math.random() * 100;
            span.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
            span.style.setProperty("--y", `${Math.sin(angle) * distance}px`);

            document.body.appendChild(span);

            // Remove after animation
            setTimeout(() => span.remove(), 800);
        }
    }, 600);
}

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIdx = Math.floor(Math.random() * 3);
    return options[randomIdx];
}

const showWinner = (userWin) => {
    if(userWin){
        userScore++;
        userScoreBoard.innerText=userScore;
        console.log("You Win !");
        msg.innerText = "You Win !";
        msg.style.backgroundColor = "lightgreen";
        showBurstEmoji("🎉");
    }
    else{
        compScore++;
        compScoreBoard.innerText=compScore;
        console.log("Computer Wins !");
        msg.innerText = "Computer Wins !";
        msg.style.backgroundColor = "rgba(230, 107, 105, 1)";
        showBurstEmoji("😢");
    }
}

const drawGame = () => {
    console.log("game was draw.");
    msg.innerText = "Game was a Draw !";
    msg.style.backgroundColor = "rgba(126, 205, 248, 1)";
    showBurstEmoji("😐");
}

const playGame = (userChoice) => {
    console.log("userChoice = ",userChoice);

    const compChoice = genCompChoice();
    console.log("Comp choice = ", compChoice);

    if( userChoice === compChoice)
        drawGame();
    else{
        let userWin = true;
        if(userChoice === "rock")
            //scissors, paper
            userWin = compChoice === "paper" ? false : true;
        else if(userChoice === "paper")
            //rock, scissors
            userWin = compChoice === "scissors" ? false : true;
        else
            //rock, paper
            userWin = compChoice === "rock" ? false : true;
        showWinner(userWin);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
})