/* QUESTION BANK */

const questionBank = [

{q:"Capital of India?",options:["Delhi","Mumbai","Chennai","Kolkata"],answer:0},
{q:"Largest ocean?",options:["Atlantic","Pacific","Indian","Arctic"],answer:1},
{q:"Fastest land animal?",options:["Lion","Tiger","Cheetah","Leopard"],answer:2},
{q:"Which planet is called Red Planet?",options:["Mars","Earth","Jupiter","Saturn"],answer:0},
{q:"Largest country?",options:["USA","China","Russia","India"],answer:2},

{q:"5 + 5 ?",options:["8","10","12","9"],answer:1},
{q:"10 × 5 ?",options:["50","40","60","45"],answer:0},
{q:"Square of 12?",options:["124","144","154","134"],answer:1},
{q:"15 + 25 ?",options:["35","40","45","50"],answer:1},
{q:"100 / 5 ?",options:["10","20","25","30"],answer:1},

{q:"20% of 200 ?",options:["20","30","40","50"],answer:2},
{q:"3² ?",options:["6","9","12","3"],answer:1},
{q:"Cube of 3?",options:["6","9","27","12"],answer:2},
{q:"8 × 7 ?",options:["54","56","64","48"],answer:1},
{q:"50 + 60 ?",options:["100","110","120","90"],answer:1},

{q:"Find next: 2,4,6,8 ?",options:["9","10","11","12"],answer:1},
{q:"Find next: 1,4,9,16 ?",options:["20","25","36","30"],answer:1},
{q:"Odd one out",options:["Apple","Banana","Carrot","Mango"],answer:2},
{q:"Dog : Puppy :: Cat : ?",options:["Kitten","Cub","Calf","Baby"],answer:0},
{q:"Sun rises in ?",options:["West","North","East","South"],answer:2},

{q:"Clock has how many hours?",options:["10","12","24","60"],answer:1},
{q:"Next number: 5,10,15 ?",options:["18","20","25","30"],answer:1},
{q:"Odd number",options:["2","4","6","7"],answer:3},
{q:"Largest mammal?",options:["Elephant","Blue whale","Tiger","Giraffe"],answer:1},
{q:"Which gas plants use?",options:["Oxygen","Nitrogen","CO2","Hydrogen"],answer:2},

{q:"HTML stands for?",options:["Hyper Text Markup Language","High Text Machine","Hyper Transfer","None"],answer:0},
{q:"CSS used for?",options:["Styling","Programming","Database","Logic"],answer:0},
{q:"JavaScript used for?",options:["Style","Interactivity","Database","Server"],answer:1},
{q:"Which is programming language?",options:["HTML","CSS","Java","XML"],answer:2},
{q:"Which tag is paragraph?",options:["<h1>","<p>","<div>","<span>"],answer:1},

{q:"Which language runs in browser?",options:["Java","Python","JavaScript","C++"],answer:2},
{q:"Git used for?",options:["Version control","Coding","Design","Hosting"],answer:0},
{q:"Database example?",options:["MySQL","HTML","CSS","JS"],answer:0},
{q:"Loop in Java?",options:["for","if","switch","class"],answer:0},
{q:"Which is OS?",options:["Windows","Google","HTML","CSS"],answer:0}

];


/* VARIABLES */

let questions=[];
let playerName="";
let score=0;
let current=0;
let timer;
let timeLeft=15;


/* START BUTTON */

document.getElementById("startBtn").onclick=startQuiz;


/* START QUIZ */

function startQuiz(){

playerName=document.getElementById("playerName").value.trim();

if(playerName===""){
alert("Enter your name");
return;
}

document.getElementById("loginPage").classList.add("hidden");
document.getElementById("quizPage").classList.remove("hidden");

/* GET RANDOM 15 QUESTIONS */

questions=getRandomQuestions();

current=0;
score=0;

showQuestion();

}


/* RANDOM QUESTION SELECTOR */

function getRandomQuestions(){

let shuffled=[...questionBank].sort(()=>Math.random()-0.5);

return shuffled.slice(0,15);

}


/* SHOW QUESTION */

function showQuestion(){

if(current>=questions.length){
finishQuiz();
return;
}

let q=questions[current];

document.getElementById("progress").innerText=
"QUESTION "+(current+1)+" / "+questions.length;

document.getElementById("question").innerText=q.q;

const optionsDiv=document.getElementById("options");
optionsDiv.innerHTML="";

q.options.forEach((opt,index)=>{

let div=document.createElement("div");
div.classList.add("option");
div.innerText=opt;

div.onclick=()=>selectAnswer(index);

optionsDiv.appendChild(div);

});

startTimer();

}


/* TIMER */

function startTimer(){

timeLeft=15;

document.getElementById("timer").innerText="⏱ "+timeLeft;

clearInterval(timer);

timer=setInterval(()=>{

timeLeft--;

document.getElementById("timer").innerText="⏱ "+timeLeft;

if(timeLeft<=0){

clearInterval(timer);

current++;

showQuestion();

}

},1000);

}


/* ANSWER CLICK */

function selectAnswer(index){

clearInterval(timer);

const q=questions[current];

const options=document.querySelectorAll(".option");

options.forEach((opt,i)=>{

if(i===q.answer){
opt.classList.add("correct");
}

if(i===index && i!==q.answer){
opt.classList.add("wrong");
}

});

if(index===q.answer){
score++;
}

setTimeout(()=>{

current++;

showQuestion();

},1000);

}


/* FINISH QUIZ */

function finishQuiz(){

document.getElementById("quizPage").classList.add("hidden");
document.getElementById("leaderboardPage").classList.remove("hidden");

saveScore();
loadLeaderboard();

}


/* SAVE SCORE */

function saveScore(){

let board=JSON.parse(localStorage.getItem("leaderboard"))||[];

board.push({name:playerName,score:score});

board.sort((a,b)=>b.score-a.score);

localStorage.setItem("leaderboard",JSON.stringify(board));

}


/* LOAD LEADERBOARD */

function loadLeaderboard(){

let board=JSON.parse(localStorage.getItem("leaderboard"))||[];

let body=document.getElementById("leaderboardBody");

body.innerHTML="";

board.slice(0,10).forEach((p,i)=>{

let row=document.createElement("tr");

row.innerHTML=

"<td>"+(i+1)+"</td>"+
"<td>"+p.name+"</td>"+
"<td>"+p.score+"</td>";

body.appendChild(row);

});

}


/* RESET LEADERBOARD */

function clearLeaderboard(){

localStorage.removeItem("leaderboard");

document.getElementById("leaderboardBody").innerHTML="";

alert("Leaderboard cleared!");

}


/* RESTART QUIZ */

function restartQuiz(){

location.reload();

}