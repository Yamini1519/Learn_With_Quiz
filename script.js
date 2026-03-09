const questions = [

{
category:"programming",
question:"Who developed C programming language?",
answers:[
{text:"Charles Babbage",correct:false},
{text:"Tim Berners-Lee",correct:false},
{text:"Al-Khwarizmi",correct:false},
{text:"Dennis Ritchie",correct:true}
],
explanation:"Dennis Ritchie developed the C programming language at Bell Labs in 1972."
},

{
category:"computer",
question:"The third generation computer used....",
answers:[
{text:"Transistors",correct:false},
{text:"Vacuum tube",correct:false},
{text:"Chip",correct:false},
{text:"Integrated Circuit",correct:true}
],
explanation:"Third generation computers used Integrated Circuits (ICs)."
},

{
category:"programming",
question:"Who among the following has designed the Erlang programming language?",
answers:[
{text:"Larry Wall",correct:false},
{text:"Joe Armstrong",correct:true},
{text:"Guido van Rossum",correct:false},
{text:"Yukihiro Matsumoto",correct:false}
],
explanation:"Joe Armstrong designed the Erlang programming language."
},

{
category:"programming",
question:"Who designed the JavaScript programming language?",
answers:[
{text:"Brendan Eich",correct:true},
{text:"James Gosling",correct:false},
{text:"Guido van Rossum",correct:false},
{text:"Rasmus Lerdorf",correct:false}
],
explanation:"Brendan Eich created JavaScript in 1995 while working at Netscape."
},

{
category:"computer",
question:"Which among the following is the shortcut key to open a new window?",
answers:[
{text:"Shift+N",correct:false},
{text:"Alt+N",correct:false},
{text:"Ctrl+N",correct:true},
{text:"Alt+F5",correct:false}
],
explanation:"Ctrl+N is used to open a new window in many applications."
},

{
category:"network",
question:"Which among the following connects two networks?",
answers:[
{text:"Bus",correct:false},
{text:"Gateway",correct:true},
{text:"HTTP",correct:false},
{text:"Highway",correct:false}
],
explanation:"A Gateway connects different networks together."
},

{
category:"computer",
question:"Which one is the first fully supported 64-bit operating system?",
answers:[
{text:"Windows Vista",correct:false},
{text:"Linux",correct:true},
{text:"Mac",correct:false},
{text:"Windows XP",correct:false}
],
explanation:"Linux was among the first operating systems to fully support 64-bit architecture."
},

{
category:"computer",
question:"Computer Hard Disk was first introduced in 1956 by-",
answers:[
{text:"Dell",correct:false},
{text:"Apple",correct:false},
{text:"Microsoft",correct:false},
{text:"IBM",correct:true}
],
explanation:"IBM introduced the first hard disk drive in 1956."
},

{
category:"programming",
question:"Which one of the followings is a programming language?",
answers:[
{text:"HTTP",correct:false},
{text:"HTML",correct:true},
{text:"HPML",correct:false},
{text:"FTP",correct:false}
],
explanation:"HTML stands for HyperText Markup Language used for web pages."
},

{
category:"programming",
question:"Which computer program converts assembly language to machine language?",
answers:[
{text:"Interpreter",correct:false},
{text:"Compiler",correct:false},
{text:"Comparator",correct:false},
{text:"Assembler",correct:true}
],
explanation:"An Assembler converts assembly language into machine code."
},

{
category:"computer",
question:"A computer uses which type of number system to calculate and store data?",
answers:[
{text:"Decimal",correct:false},
{text:"Octal",correct:false},
{text:"Hexadecimal",correct:false},
{text:"Binary",correct:true}
],
explanation:"Computers use the binary number system (0 and 1) to store and process data."
}

];

const questionElement=document.getElementById("question");
const answerButtons=document.getElementById("answer-buttons");
const nextButton=document.getElementById("next-btn");
const timerElement=document.getElementById("timer");
const explanationElement=document.getElementById("explanation");
const categorySelect=document.getElementById("category-select");
const highScoreElement = document.getElementById("high-score");

let highScore = localStorage.getItem("highScore") || 0;
highScoreElement.innerHTML = "Best Score: " + highScore;

let filteredQuestions=[];
let currentQuestionIndex=0;
let score=0;
let timer;
let timeLeft=15;

function startQuiz(){

const selectedCategory=categorySelect.value;

if(selectedCategory==="all"){
filteredQuestions=questions;
}else{
filteredQuestions=questions.filter(q=>q.category===selectedCategory);
}

currentQuestionIndex=0;
score=0;
nextButton.innerHTML="Next";

showQuestion();
}

function showQuestion(){

resetState();

let currentQuestion=filteredQuestions[currentQuestionIndex];
let questionNo=currentQuestionIndex+1;

questionElement.innerHTML=
"Question "+questionNo+" of "+filteredQuestions.length+
"<br><br>"+currentQuestion.question;

currentQuestion.answers.forEach(answer=>{

const button=document.createElement("button");

button.innerHTML=answer.text;
button.classList.add("btn");

answerButtons.appendChild(button);

if(answer.correct){
button.dataset.correct=answer.correct;
}

button.addEventListener("click",selectAnswer);

});

startTimer();
}

function resetState(){

nextButton.style.display="none";
explanationElement.innerHTML="";

while(answerButtons.firstChild){
answerButtons.removeChild(answerButtons.firstChild);
}

clearInterval(timer);
}

function selectAnswer(e){

clearInterval(timer);

const selectedBtn=e.target;
const isCorrect=selectedBtn.dataset.correct==="true";

if(isCorrect){
selectedBtn.classList.add("correct");
score++;
}else{
selectedBtn.classList.add("incorrect");
}

Array.from(answerButtons.children).forEach(button=>{

if(button.dataset.correct==="true"){
button.classList.add("correct");
}

button.disabled=true;

});

explanationElement.innerHTML=
filteredQuestions[currentQuestionIndex].explanation;

nextButton.style.display="block";
}

function showScore(){

    resetState();

    if(score > highScore){
        highScore = score;
        localStorage.setItem("highScore", highScore);
    }

    questionElement.innerHTML =
    "You scored " + score + " out of " + filteredQuestions.length +
    "<br><br> Best Score: " + highScore;

    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){

currentQuestionIndex++;

if(currentQuestionIndex<filteredQuestions.length){
showQuestion();
}else{
showScore();
}
}

nextButton.addEventListener("click",()=>{

if(currentQuestionIndex<filteredQuestions.length){
handleNextButton();
}else{
startQuiz();
}

});

categorySelect.addEventListener("change",startQuiz);

function startTimer(){

timeLeft=15;

timerElement.innerHTML="Time: "+timeLeft;

timer=setInterval(()=>{

timeLeft--;

timerElement.innerHTML="Time: "+timeLeft;

if(timeLeft<=0){

clearInterval(timer);

Array.from(answerButtons.children).forEach(button=>{

if(button.dataset.correct==="true"){
button.classList.add("correct");
}

button.disabled=true;

});

explanationElement.innerHTML=
filteredQuestions[currentQuestionIndex].explanation;

nextButton.style.display="block";

}

},1000);

}

startQuiz();