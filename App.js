let userScore = 0;
let compScore = 0;

const userChoices = document.querySelectorAll(".user-choice");
const resultPara = document.querySelector(".result");
const userScorePara = document.querySelector(".user-score");
const compScorePara = document.querySelector(".comp-score");

userChoices.forEach((choice) => {
  console.log(choice);
  choice.addEventListener("click", () => {
    const userChoosed = choice.innerText;
    playGame(userChoosed);
  });
});

const genCompChoice = () => {
  const choiceArray = ["Stone", "Paper", "Scissor"];
  const randomVal = Math.floor(Math.random()*3);
  return choiceArray[randomVal];
}

const drawGame = () => {
 console.log("Game was draw");
 resultPara.innerText = "Game Draw";
 resultPara.style.backgroundColor = "#BFACAA";
 resultPara.style.color = "#02020A";
}

const showWinner = (userWin, userChoice, computerChoice) => {
if(userWin == true){
  userScore++;
  userScorePara.innerText = userScore;
  console.log("You win!");
  resultPara.innerText = `You Win!, You Chose ${userChoice}, Computer chose ${computerChoice} `;
  resultPara.style.backgroundColor = "rgb(20, 235, 110)";
}else{
  compScore++;
  compScorePara.innerText = compScore;
  console.log("Comp Win!");
  resultPara.innerText = `You Loose!, You Chose ${userChoice}, Computer chose ${computerChoice} `;
  resultPara.style.backgroundColor = "red";
}
}

const playGame = (userChoosed) => {
    console.log("button was clicked and user chose:", userChoosed);
    const compVal = genCompChoice();
    console.log("button was clicked and computer chose:", compVal);

    if(userChoosed == compVal){
      //when game was draw.
      drawGame();
    }else{
      let userWin;
      if(userChoosed == "Stone"){
        //coputer coice can be Paper, Scissor
        userWin = compVal == "Paper"?false:true;
        console.log(userWin);
      }else if(userChoosed == "Paper"){
        //coputer coice can be Stone, Scissor
        userWin = compVal == "Stone"?true:false;
      }else{
        //coputer coice can be Stone, Paper
        userWin = compVal == "Stone"?false:true;
      }
      showWinner(userWin, userChoosed, compVal);
    }
}


