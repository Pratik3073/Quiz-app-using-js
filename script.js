const questions =[
    {
        question:"Which is largest animal is the world?",
        answers:[
            {text:"Shark",correct:false},
            {text:"Blue whale ",correct:true},
            {text:"Elephant",correct:false},
            {text:"Giraffe",correct:false},
        ]
    },
     {
        question:"Which is smallest countey is the world?",
        answers:[
            {text:"Vatican city",correct:true},
            {text:"Bhutan",correct:false},
            {text:"Nepal",correct:false},
            {text:"Shri Lanka",correct:false},
        ]
    },
     {
        question:"Which is largest desert is the world?",
        answers:[
            {text:"Kalahari",correct:false},
            {text:"gobi",correct:true},
            {text:"sahara",correct:false},
            {text:"Antarctica",correct:false},
        ]
    },
     {
        question:"Which is smallest continent is the world?",
        answers:[
            {text:"asia",correct:false},
            {text:"Australia",correct:true},
            {text:"Arctic",correct:false},
            {text:"Africa",correct:false},
        ]
    },

];
const questionElement = document.getElementById("question");
const anwersbuttons = document.getElementById("anwers-button");
const nextbutton = document.getElementById("next");

let currentquestionindex=0;
let score=0;
function startquize(){
    currentquestionindex=0;
    score=0;
    nextbutton.innerHTML="Next";
    showquestion();
}
function showquestion(){
    resetstate();
    let currentquestion=questions[currentquestionindex];
    let questionNo = currentquestionindex +1;
    questionElement.innerHTML = questionNo+". " + currentquestion.question;

    currentquestion.answers.forEach(answer =>{
        const button = document.createElement("button");
        button.innerHTML=answer.text;
        button.classList.add("btn");
        anwersbuttons.appendChild(button);
        if(answer.correct){
            button.dataset.correct=answer.correct;
        }
        button.addEventListener("click",selectAnswer)
    });
}
function resetstate(){
    nextbutton.style.display="none";
    while(anwersbuttons.firstChild){
        anwersbuttons.removeChild(anwersbuttons.firstChild);
    }
}
function selectAnswer(e){
    const selectedBtn =e.target;
    const iscorrect = selectedBtn.dataset.correct ==="true";
    if(iscorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(anwersbuttons.children).forEach(button=>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled=true;
    });
    nextbutton.style.display="block";
}
function showsscore(){
    resetstate();
    questionElement.innerHTML=`you scored ${score} out of ${questions
        .length}!`
        nextbutton.innerHTML="play again";
        nextbutton.style.display="black";
}

function handelnextbutton(){
    currentquestionindex++;
    if(currentquestionindex < questions.length){
        showquestion();
    }
    else{
        showsscore();
    }
}
nextbutton.addEventListener("click",()=>{
    if(currentquestionindex < questions.length){
        handelnextbutton();
    }
    else{
       startquize(); 
    }
});
startquize(); 


