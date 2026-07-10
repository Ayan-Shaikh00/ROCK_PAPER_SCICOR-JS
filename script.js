function playGame(userChoice){

    let choices = ["Rock","Paper","Scissors"];

    let randomIndex = Math.floor(Math.random()*3);

    let computerChoice = choices[randomIndex];

    document.getElementById("userChoice").innerHTML =
    "Your Choice: " + userChoice;

    document.getElementById("computerChoice").innerHTML =
    "Computer Choice: " + computerChoice;

    let result = "";

    if(userChoice === computerChoice){
        result = "It's a Draw!";
    }

    else if(
        (userChoice === "Rock" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Rock") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ){
        result = "🎉 You Win!";
    }

    else{
        result = "😢 Computer Wins!";
    }

    document.getElementById("result").innerHTML =
    "Result: " + result;
}

function resetGame(){

    document.getElementById("userChoice").innerHTML =
    "Your Choice:";

    document.getElementById("computerChoice").innerHTML =
    "Computer Choice:";

    document.getElementById("result").innerHTML =
    "Result:";
}