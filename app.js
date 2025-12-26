let playgame = confirm("Shall we play a game?");

if (playgame) {
    let playerchoice = prompt("Please enter rock, paper or scissor");

    if (playerchoice) {
        let playerone = playerchoice.trim().toLowerCase();

        if (
            playerone === "rock" ||
            playerone === "paper" ||
            playerone === "scissor"
        ) {
            let computerchoice = Math.floor(Math.random() * 3 + 1);
            let computer =
                computerchoice === 1
                    ? "rock"
                    : computerchoice === 2
                    ? "paper"
                    : "scissor";

            let result =
                playerone === computer
                    ? "Game Tie"
                    : playerone === "rock" && computer === "paper"
                    ? "Computer wins"
                    : playerone === "paper" && computer === "scissor"
                    ? "Computer wins"
                    : playerone === "scissor" && computer === "rock"
                    ? "Computer wins"
                    : "Player wins";

            alert(result);

            let playagain = confirm("Play again?");
            playagain ? location.reload() : alert("Ok, thanks for playing!");
        } else {
            alert("You didn't enter rock, paper or scissor properly.");
        }
    } else {
        alert("I guess you changed your mind. It's ok.");
    }
} else {
    alert("Maybe next time 😊");
}
