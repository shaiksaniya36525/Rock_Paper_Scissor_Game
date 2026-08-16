let userScore = 0;
let comScore = 0;

const choices = document.querySelectorAll(".choice");

const userScorePara = document.querySelector("#user");
const compScorePara = document.querySelector("#comp");
const msg = document.querySelector("#msg");
const playAgainBtn = document.querySelector("#playAgain");


// Show winner and increase score
const showWinner = (userWin) => {

    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;

        msg.innerText = "🎉 You Won!";
        msg.className = "win";
    } 
    else {
        comScore++;
        compScorePara.innerText = comScore;

        msg.innerText = "😢 You Lose!";
        msg.className = "lose";
    }

};


// Draw function
const draw = () => {

    msg.innerText = "🤝 Game Draw!";
    msg.className = "draw";

};


// Generate computer choice
const gencompChoice = () => {

    const options = ["rock", "paper", "scissor"];

    const randomIdx = Math.floor(Math.random() * 3);

    return options[randomIdx];

};


// Play game
const playGame = (userChoice) => {

    console.log("userChoice =", userChoice);

    const compChoice = gencompChoice();

    console.log("compChoice =", compChoice);


    // Draw
    if (userChoice == compChoice) {

        draw();

    }

    // Winner
    else {

        let userWin = true;

        if (userChoice == "rock") {

            userWin = compChoice == "paper" ? false : true;

        }

        else if (userChoice == "paper") {

            userWin = compChoice == "scissor" ? false : true;

        }

        else {

            userWin = compChoice == "rock" ? false : true;

        }

        showWinner(userWin);

    }

};


// Add click event to choices
choices.forEach((choice) => {

    choice.addEventListener("click", () => {

        const userChoice = choice.getAttribute("id");

        playGame(userChoice);

    });

});


// Play Again button
playAgainBtn.addEventListener("click", () => {

    userScore = 0;
    comScore = 0;

    userScorePara.innerText = "0";
    compScorePara.innerText = "0";

    msg.innerText = "✨ Play Your Turn ✨";
    msg.className = "";

});